//! Effect-based direct-style async lowering and sync-await elision.
//!
//! Compiled TypeScript `async` functions that never suspend, create or observe a `Promise`,
//! enqueue microtasks, schedule timers, call `once()` / `fetch()` / imported JavaScript, or
//! invoke unknown/suspending callbacks do not need PHP Fibers, `JsJobs::async`, `JsJobs::await`,
//! or `JsJobs::run`. They lower directly to synchronous PHP functions.
//!
//! Non-suspending `async` helpers with no `await` that are still observed as Promise-returning
//! values (called without `await` or passed as callables) lower to a direct `helper__sync` body
//! plus a zero-Fiber try/catch `JsPromise` wrapper. Non-suspending callers at `await helper(...)`
//! or `<AsyncComponent />` invoke the direct synchronous target directly.
use super::*;

#[derive(Clone, Debug)]
pub(super) enum AsyncDirect {
    /// A synchronous SpacePress runtime expression (e.g. `\SpacePress\Seam::kindList(...)`)
    /// that never returns a `JsPromise` and never suspends.
    SyncExpr(String),
    /// A direct call to a compiled TypeScript `async` helper (not a generator / `.js` module).
    AsyncHelper {
        callee: String,
        args_php: String,
    },
}

#[derive(Clone)]
pub(super) struct AsyncFunctionInfo {
    pub name: String,
    pub is_root: bool,
    pub params_php: String,
    pub body: String,
    pub docs: String,
    pub body_docs: String,
    pub wrapper_docs: String,
    pub placeholder: String,
}

#[derive(Clone)]
pub(super) enum DeferredSite {
    Await {
        token: String,
        owner: String,
        kind: AsyncDirect,
        fallback_php: String,
    },
    JsxComponent {
        token: String,
        callee: String,
        value_fn_php: String,
        props_php: String,
        fallback_php: String,
    },
}

#[derive(Default)]
pub(super) struct AsyncLowering {
    /// Compiled functions (PHP names) whose own body performs an operation that may suspend,
    /// enqueue microtasks, create/observe a `JsPromise`, or invoke an unknown callback.
    pub direct_suspends: HashSet<String>,
    /// Compiled TypeScript `async` (non-generator) functions whose emission is deferred until
    /// the full call graph is known.
    pub async_functions: IndexMap<String, AsyncFunctionInfo>,
    /// PHP names of compiled TypeScript `async` functions (registered before body compilation
    /// so recursive calls recognize them).
    pub known_async: HashSet<String>,
    /// Compiled functions whose own body contains at least one `await` expression.
    pub has_await: HashSet<String>,
    /// Compiled `async` helpers observed as Promise-returning values (called without immediate
    /// `await`, escaped as a callable value, or installed on a class/object).
    pub needs_promise_wrapper: HashSet<String>,
    /// Span of the direct operand currently being compiled inside `await <expr>`.
    pub immediate_await: Option<Span>,
    /// True while compiling the callee expression of a JSX `<Component ... />`.
    pub in_jsx_component_callee: bool,
    /// Placeholder sites emitted inside function bodies, resolved in reverse emission order.
    pub deferred_sites: Vec<DeferredSite>,
    next_id: usize,
}

pub(super) struct AsyncLoweringCheckpoint {
    direct_suspends: HashSet<String>,
    has_await: HashSet<String>,
    needs_promise_wrapper: HashSet<String>,
    known_async: HashSet<String>,
    async_functions_len: usize,
    deferred_sites_len: usize,
    immediate_await: Option<Span>,
    in_jsx_component_callee: bool,
    next_id: usize,
}

impl AsyncLowering {
    pub(super) fn next_token(&mut self, prefix: &str) -> String {
        let id = self.next_id;
        self.next_id += 1;
        format!("/*__SP_{prefix}_{id}__*/")
    }

    pub(super) fn checkpoint(&mut self) -> AsyncLoweringCheckpoint {
        AsyncLoweringCheckpoint {
            direct_suspends: std::mem::take(&mut self.direct_suspends),
            has_await: std::mem::take(&mut self.has_await),
            needs_promise_wrapper: std::mem::take(&mut self.needs_promise_wrapper),
            known_async: self.known_async.clone(),
            async_functions_len: self.async_functions.len(),
            deferred_sites_len: self.deferred_sites.len(),
            immediate_await: self.immediate_await,
            in_jsx_component_callee: self.in_jsx_component_callee,
            next_id: self.next_id,
        }
    }

    pub(super) fn restore_or_commit(&mut self, cp: AsyncLoweringCheckpoint, ok: bool) {
        let added_suspends = std::mem::replace(&mut self.direct_suspends, cp.direct_suspends);
        let added_awaits = std::mem::replace(&mut self.has_await, cp.has_await);
        let added_wrappers = std::mem::replace(&mut self.needs_promise_wrapper, cp.needs_promise_wrapper);
        self.immediate_await = cp.immediate_await;
        self.in_jsx_component_callee = cp.in_jsx_component_callee;
        if ok {
            self.direct_suspends.extend(added_suspends);
            self.has_await.extend(added_awaits);
            self.needs_promise_wrapper.extend(added_wrappers);
        } else {
            self.known_async = cp.known_async;
            self.async_functions.truncate(cp.async_functions_len);
            self.deferred_sites.truncate(cp.deferred_sites_len);
            self.next_id = cp.next_id;
        }
    }
}

/// Whether a value of type `ty` can hold a `JsPromise` at runtime (requiring Promise adoption
/// if returned from an `async` function).
pub(super) fn may_be_promise(ty: &Ty) -> bool {
    match ty {
        Ty::Promise(_) | Ty::Dynamic | Ty::Unknown => true,
        Ty::Union(ts) => ts.iter().any(may_be_promise),
        _ => false,
    }
}

impl Compiler<'_, '_> {
    /// Marks the current function as potentially suspending or invoking unknown/dynamic code.
    /// Does not itself force `JsJobs::run` on purely synchronous roots.
    pub(super) fn mark_suspends(&mut self) {
        if !self.current.is_empty() {
            self.async_lowering.direct_suspends.insert(self.current.clone());
        }
    }

    /// Marks the current function as both suspending and actively using `JsJobs` / `JsPromise` /
    /// timers (so any root reaching it will be wrapped in `JsJobs::run`).
    pub(super) fn mark_job_suspends(&mut self) {
        self.mark_uses_jobs();
        self.mark_suspends();
    }

    /// Runs the whole-program fixed-point non-suspending analysis, expands deferred `async`
    /// function declarations (direct-style, zero-Fiber Promise wrapper, or Fiber `JsJobs::async`),
    /// and resolves all deferred `await` and JSX component sites.
    pub(super) fn finalize_async_lowering(&mut self) {
        if self.async_lowering.async_functions.is_empty() && self.async_lowering.deferred_sites.is_empty() {
            return;
        }

        // Reverse call graph: callee -> callers.
        let mut callers: HashMap<String, Vec<String>> = HashMap::new();
        for (caller, callees) in &self.calls {
            for callee in callees {
                callers.entry(callee.clone()).or_default().push(caller.clone());
            }
        }

        // Fixed-point computation of `suspending`:
        // 1. Seed with `direct_suspends` and any `async` helper with `await` that is observed as a
        //    Promise value (`needs_promise_wrapper`) — because an `await` inside an unawaited call
        //    must yield before the caller's subsequent synchronous code runs (ES2019).
        // 2. If `callee` is suspending, every caller of `callee` is suspending.
        // 3. If `caller` is suspending and calls an `async` function `callee` that contains `await`,
        //    `callee` must also stay suspending so its `await` yields on `caller`'s microtask queue.
        let mut suspending: HashSet<String> = self.async_lowering.direct_suspends.clone();
        let mut worklist: Vec<String> = suspending.iter().cloned().collect();
        for name in &self.async_lowering.needs_promise_wrapper {
            if self.async_lowering.has_await.contains(name) && suspending.insert(name.clone()) {
                worklist.push(name.clone());
            }
        }
        while let Some(node) = worklist.pop() {
            if let Some(cs) = callers.get(&node) {
                for caller in cs {
                    if suspending.insert(caller.clone()) {
                        worklist.push(caller.clone());
                    }
                }
            }
            if let Some(callees) = self.calls.get(&node) {
                for callee in callees {
                    if self.async_lowering.async_functions.contains_key(callee)
                        && self.async_lowering.has_await.contains(callee)
                        && suspending.insert(callee.clone())
                    {
                        worklist.push(callee.clone());
                    }
                }
            }
        }

        // Build the token -> PHP map for deferred `async` functions and sites, then expand
        // `self.output` in a single O(|output|) pass.
        let async_fns = std::mem::take(&mut self.async_lowering.async_functions);
        let mut sync_targets: HashMap<String, String> = HashMap::new();
        let mut replacements: HashMap<String, String> = HashMap::with_capacity(
            async_fns.len() + self.async_lowering.deferred_sites.len(),
        );

        for (_, info) in async_fns {
            let emitted = if suspending.contains(&info.name) {
                self.uses_jobs = true;
                self.job_functions.insert(info.name.clone());
                let body_name = self.unique_name(&format!("{}__body", info.name));
                let callee = format!("\\Closure::fromCallable({})", php_str(&format!("\\SpacePressApp\\{body_name}")));
                format!(
                    "{}function {body_name}({}) {{\n{}}}\n\n{}function {}(mixed ...$args) {{\n\treturn \\SpacePress\\JsJobs::async({callee}, $args);\n}}\n",
                    info.body_docs, info.params_php, info.body, info.wrapper_docs, info.name
                )
            } else if !info.is_root && self.async_lowering.needs_promise_wrapper.contains(&info.name) {
                // Non-suspending `async` helper with no `await` (guaranteed by fixed-point rule 1)
                // that is still called without `await` or escaped as a callable value: emit a
                // direct sync body plus a zero-Fiber Promise wrapper.
                let sync_name = self.unique_name(&format!("{}__sync", info.name));
                sync_targets.insert(info.name.clone(), sync_name.clone());
                format!(
                    "{}function {sync_name}({}) {{\n{}}}\n\n{}function {}(mixed ...$args) {{\n\ttry {{\n\t\treturn \\SpacePress\\JsPromise::from(\\SpacePressApp\\{sync_name}(...$args));\n\t}} catch (\\SpacePress\\JsError $e) {{\n\t\treturn \\SpacePress\\JsPromise::rejected(\\SpacePress\\Js::thrownValue($e));\n\t}}\n}}\n",
                    info.docs, info.params_php, info.body, info.wrapper_docs, info.name
                )
            } else {
                // Non-suspending root or direct-only async helper: emit a plain synchronous PHP
                // function with zero Fiber, JsPromise, or JsJobs overhead.
                sync_targets.insert(info.name.clone(), info.name.clone());
                format!("{}function {}({}) {{\n{}}}\n", info.docs, info.name, info.params_php, info.body)
            };
            replacements.insert(info.placeholder, emitted);
        }

        let sites = std::mem::take(&mut self.async_lowering.deferred_sites);
        for site in sites {
            match site {
                DeferredSite::Await {
                    token,
                    owner,
                    kind,
                    fallback_php,
                } => {
                    let replacement = if !suspending.contains(&owner) {
                        match kind {
                            AsyncDirect::SyncExpr(inner_php) => inner_php,
                            AsyncDirect::AsyncHelper { callee, args_php } => {
                                if let Some(target) = sync_targets.get(&callee) {
                                    format!("\\SpacePressApp\\{target}({args_php})")
                                } else {
                                    self.uses_jobs = true;
                                    self.job_functions.insert(owner);
                                    fallback_php
                                }
                            }
                        }
                    } else {
                        self.uses_jobs = true;
                        self.job_functions.insert(owner);
                        fallback_php
                    };
                    replacements.insert(token, replacement);
                }
                DeferredSite::JsxComponent {
                    token,
                    callee,
                    value_fn_php,
                    props_php,
                    fallback_php,
                } => {
                    let replacement = if !suspending.contains(&callee) {
                        match sync_targets.get(&callee) {
                            Some(sync_name) if sync_name != &callee => {
                                format!("\\SpacePress\\Html::syncComponent(\\SpacePressApp\\{sync_name}(...), {props_php})")
                            }
                            _ => {
                                format!("\\SpacePress\\Html::syncComponent({value_fn_php}, {props_php})")
                            }
                        }
                    } else {
                        fallback_php
                    };
                    replacements.insert(token, replacement);
                }
            }
        }

        let mut expanded = String::with_capacity(self.output.len());
        expand_tokens(&self.output, &replacements, &mut expanded);
        self.output = expanded;
    }
}

fn expand_tokens(src: &str, map: &HashMap<String, String>, out: &mut String) {
    let mut cursor = 0;
    while let Some(rel) = src[cursor..].find("/*__SP_") {
        let start = cursor + rel;
        out.push_str(&src[cursor..start]);
        if let Some(end_rel) = src[start..].find("__*/") {
            let end = start + end_rel + 4;
            let token = &src[start..end];
            if let Some(val) = map.get(token) {
                expand_tokens(val, map, out);
                cursor = end;
                continue;
            }
        }
        out.push_str("/*__SP_");
        cursor = start + "/*__SP_".len();
    }
    out.push_str(&src[cursor..]);
}
