import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { test, type TestContext } from "node:test";
import { runInNewContext } from "node:vm";
import { transformSync } from "esbuild";

import { reactPage } from "../../src/compiler/react-page.ts";
import type { Page } from "../../src/compiler/import-page.ts";

async function project(t: TestContext) {
  const temp = await mkdtemp(path.join(tmpdir(), "spacepress-react-"));
  t.after(() => rm(temp, { recursive: true, force: true }));
  const root = path.join(temp, "site");
  await mkdir(root);
  const files = new Map<string, string | Uint8Array>();
  return {
    files, root,
    convert: (source: string) => reactPage(path.join(root, "Landing.tsx"), source, files),
  };
}

// Render the generated component with the generated page props and verify
// that edited values reach the original React tree.
function render(page: Page, edits: Record<string, unknown> = {}) {
  const tag = page.tags[0]!.replace(/\/>$/, "{...edits} />");
  const source = page.components + "\nimport { renderToStaticMarkup } from 'react-dom/server';\nresult.html = renderToStaticMarkup(" + tag + ");";
  const { code } = transformSync(source, { loader: "tsx", jsx: "automatic", format: "cjs" });
  const result = { html: "" };
  runInNewContext(code, { require: createRequire(import.meta.url), module: {}, result, edits });
  return result.html;
}

test("preserves local components, styles, state and literal page copy", async (t) => {
  const { root, convert, files } = await project(t);
  await writeFile(path.join(root, "Heading.tsx"), 'export function Heading({ title }: { title: string }) { return <h2>{title}</h2> }');
  await writeFile(path.join(root, "theme.css"), "h2 { color: red }");
  const page = await convert(`
    import "./theme.css";
    import { Heading } from "./Heading";
    import { useState } from "react";
    export default function Report() {
      const [count, setCount] = useState(4);
      return <main><Heading title="News &amp; notes" />
        <button id="next" onClick={() => setCount(count + 1)}>Count {count}</button>
        <a href={"/docs"}>Read</a></main>
    }
  `);
  assert.equal(page.title, "Report");
  assert.equal(page.layout, "{children}");
  assert.equal(page.imports, 'import "./page.css";\n');
  assert.match(String(files.get("sp/app/page.css")), /color: red/);
  assert.deepEqual(page.tags, ['<Report title="News &amp; notes" text="Count " href="/docs" linkLabel="Read" />']);
  assert.equal(render(page), '<main><h2>News &amp; notes</h2><button id="next">Count 4</button><a href="/docs">Read</a></main>');
  assert.equal(render(page, { title: "Budget", href: "/new" }), '<main><h2>Budget</h2><button id="next">Count 4</button><a href="/new">Read</a></main>');
});

test("lifts module, local and inline lists into re-orderable page props", async (t) => {
  const { convert } = await project(t);
  const page = await convert(`
    const plans = [{name: "Basic", href: "/a"}, {href: "/b", name: "Pro"}];
    const Pricing = () => {
      const labels = ["Monthly", "Yearly"];
      return <section>
        {plans.map(({name, href}) => <a key={name} href={href}>{name}</a>)}
        {labels.map(label => <b key={label}>{label}</b>)}
        {["Buy", "Try"].map((item, i) => <i key={i}>{item}</i>)}
      </section>
    };
    export default Pricing;
  `);
  assert.deepEqual(page.tags, ['<Pricing plans={[{"name":"Basic","href":"/a"},{"href":"/b","name":"Pro"}]} labels={["Monthly","Yearly"]} items={["Buy","Try"]} />']);
  assert.equal(render(page, { plans: [{ name: "Business", href: "/c" }], labels: ["Yearly", "Monthly"], items: ["Join"] }),
    '<section><a href="/c">Business</a><b>Yearly</b><b>Monthly</b><i>Join</i></section>');
});

test("leaves computed data, IDs, handlers, heterogeneous arrays and shared variables in code", async (t) => {
  const { convert } = await project(t);
  const page = await convert(`
    const shared = ["Shared"];
    export default () => <div data-name={shared[0]}>
      <h2>Catalog</h2>
      {[{id: "a", title: "First"}].map(row => <b key={row.id}>{row.title}</b>)}
      {[{title: String(42)}].map(row => <i key={row.title}>{row.title}</i>)}
      {[{title: "B"}, {title: "C", href: "/c"}].map(row => <u key={row.title}>{row.title}</u>)}
      {["Action"].map(row => <button key={row} onClick={() => alert(row)}>{row}</button>)}
      {["Code"].map(row => <b key={row} id={row}>{row}</b>)}
      {shared.map(row => <b key={row}>{row}</b>)}
    </div>
  `);
  assert.deepEqual(page.tags, ['<ImportedPage heading="Catalog" />']);
  assert.equal(render(page, { heading: "List" }),
    '<div data-name="Shared"><h2>List</h2><b>First</b><i>42</i><u>B</u><u>C</u><button>Action</button><b id="Code">Code</b><b>Shared</b></div>');
});

test("keeps script URLs and event code out of the editor when adapting a lowercase export", async (t) => {
  const { convert } = await project(t);
  const page = await convert(`
    const landing = () => {
      const notify = () => alert(<strong>Internal message</strong>);
      return <div><script src="/boot.js"/><button onClick={notify}>Join</button></div>;
    };
    export default landing;
  `);
  assert.deepEqual(page.tags, ['<ImportedPage text="Join" />']);
  assert.equal(render(page), '<div><script src="/boot.js"></script><button>Join</button></div>');
});

test("rejects imports outside the entry directory and private files before emitting a project", async (t) => {
  const { root, convert, files } = await project(t);
  for (const file of ["../outside.ts", ".hidden.ts", "env.ts", "credentials.ts", "data.json", "api.server.ts"])
    await writeFile(path.join(root, file), 'export const content = "unpublished"');
  await symlink(path.join(root, "../outside.ts"), path.join(root, "alias.ts"));
  for (const file of ["../outside.ts", "./alias.ts", "./.hidden.ts", "./env.ts", "./credentials.ts", "./data.json", "./api.server.ts"]) {
    await assert.rejects(convert(`import {content} from "${file}"; export default () => <p>{content}</p>`),
      /Import only browser modules inside the entry directory/);
  }
  assert.equal(files.size, 0);
});

test("refuses server modules, async pages and pages needing application inputs", async (t) => {
  const { root, convert } = await project(t);
  await writeFile(path.join(root, "data.ts"), '/* internal */ "use server"; export const content = "off limits"');
  await assert.rejects(convert('import {content} from "./data"; export default () => <p>{content}</p>'), /Server code/);
  await assert.rejects(convert('"use server"; export default () => <p>Server</p>'), /Server code/);
  await assert.rejects(convert('export default async function Page() { return <p>Async</p> }'), /default React page/);
  await assert.rejects(convert('export default ({title}) => <h2>{title}</h2>'), /default React page/);
});
