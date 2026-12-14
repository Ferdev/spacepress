//! Prepare a disposable Deploy www checkout. Only write the reviewed transitions,
//! using the sync API's exact expected digest. Never infer deletes or restore trash.
use serde::Deserialize;
use serde_json::{Value, json};
use spacepress::sync::{
    canon,
    client::{Client, Credential},
    files, yaml_out,
};
use std::{
    collections::BTreeMap,
    env, fs,
    io::Write,
    path::Path,
    process::{Command, Stdio},
};

#[derive(Deserialize)]
struct Review {
    uid: String,
    before: String,
    after: String,
    source: String,
    #[serde(default)]
    allow_create: bool,
}
type Reviews = BTreeMap<String, Review>;

fn reviewed_files(root: &Path) -> Result<Reviews, String> {
    let reviews: Reviews = serde_json::from_str(include_str!("reviewed.json")).map_err(|e| e.to_string())?;
    let mut dirs = vec![root.join("content/docs"), root.join("content/posts")];
    while let Some(dir) = dirs.pop() {
        for entry in fs::read_dir(dir).map_err(|e| e.to_string())? {
            let path = entry.map_err(|e| e.to_string())?.path();
            let rel = path.strip_prefix(root).unwrap().to_string_lossy().replace('\\', "/");
            if path.is_symlink() {
                return Err(format!("{rel}: unexpected symlink"));
            }
            if path.is_dir() {
                dirs.push(path);
            } else if rel.ends_with(".md") && !reviews.contains_key(&rel) {
                return Err(format!("{rel}: review the new file before syncing"));
            }
        }
    }
    Ok(reviews)
}

fn source(root: &Path, path: &str, reviews: &Reviews) -> Result<Value, String> {
    let review = &reviews[path];
    let text = fs::read_to_string(root.join(path)).map_err(|e| format!("{path}: {e}"))?;
    let (mut fields, body) = files::md_record(&text).map_err(|(line, e)| format!("{path}:{line}: {e}"))?;
    if fields.shift_remove("uid").as_ref().and_then(Value::as_str) != Some(&review.uid) {
        return Err(format!("{path}: unexpected uid"));
    }
    if let Some(rel) = path.strip_prefix("content/docs/") {
        let (slug, parent) = files::tree_place(rel, "md")?;
        fields.insert("slug".into(), json!(slug));
        let parent = parent
            .map(|p| {
                reviews
                    .get(&format!("content/docs/{p}"))
                    .map(|r| &r.uid)
                    .ok_or_else(|| format!("{path}: unknown parent"))
            })
            .transpose()?;
        fields.insert("parent".into(), json!(parent));
    }
    let record = json!({"uid": review.uid, "fields": fields, "body": body});
    if canon::digest(&Value::String(text)) != review.source && canon::digest(&record) != review.after {
        return Err(format!("{path}: Git content changed since review"));
    }
    Ok(record)
}

// A missing draft can be created, but a trash marker is an explicit editor decision.
fn transition<'a>(review: &'a Review, current: Option<&Value>) -> Result<Option<&'a str>, &'static str> {
    match current {
        Some(item) if item["trashed"] == false && item["digest"] == review.after => Ok(None),
        Some(item) if item["trashed"] == false && item["digest"] == review.before => Ok(Some(&review.before)),
        None if review.allow_create => Ok(Some("absent")),
        _ => Err("WordPress changed since review. Check spacepress sync status."),
    }
}

// Keep the reviewed bodies on stdin, separate from the remote shell and its argument size limit.
fn wp_command(user: u64) -> String {
    let code = include_str!("apply.php")
        .strip_prefix("<?php")
        .unwrap()
        .replace('\'', "'\\''");
    format!("wp --user={user} eval '{code}'")
}

fn publish_updates(client: &Client, updates: &[Value]) -> Result<(), String> {
    let user = client.get("/me").map_err(|e| e.message())?["id"]
        .as_u64()
        .filter(|id| *id > 0)
        .ok_or("Missing authenticated WordPress user")?;
    let required = |key| {
        env::var(key)
            .ok()
            .filter(|v| !v.is_empty())
            .ok_or_else(|| format!("Missing {key}"))
    };
    let host = required("PRESSABLE_SSH_HOST")?;
    let login = required("PRESSABLE_SSH_USER")?;
    let mut known_hosts = tempfile::NamedTempFile::new().map_err(|e| e.to_string())?;
    writeln!(known_hosts, "{}", required("PRESSABLE_SSH_KNOWN_HOSTS")?).map_err(|e| e.to_string())?;
    let batch = json!({"site": required("SITE_URL")?, "user": user, "updates": updates});
    let mut child = Command::new("sshpass")
        .args([
            "-e",
            "ssh",
            "-T",
            "-o",
            "PreferredAuthentications=password",
            "-o",
            "PubkeyAuthentication=no",
        ])
        .args(["-o", "StrictHostKeyChecking=yes", "-o"])
        .arg(format!("UserKnownHostsFile={}", known_hosts.path().display()))
        .args(["--", &format!("{login}@{host}"), &wp_command(user)])
        .env_remove("SP_APP_PASSWORD")
        .stdin(Stdio::piped())
        .spawn()
        .map_err(|e| format!("Starting website sync: {e}"))?;
    let sent = child.stdin.take().unwrap().write_all(batch.to_string().as_bytes());
    let status = child.wait().map_err(|e| e.to_string())?;
    if !status.success() {
        return Err(format!(
            "WordPress content sync failed ({status}). Check sync status before retrying."
        ));
    }
    sent.map_err(|e| format!("Sending reviewed content: {e}"))
}

fn prepare(root: &Path, client: &Client, publish: bool) -> Result<(), String> {
    let reviews = reviewed_files(root)?;
    let mut pending = Vec::new();
    let mut stored = BTreeMap::new();
    for collection in ["docs", "posts"] {
        let route = format!("/sync/{collection}");
        let mut live = BTreeMap::new();
        let mut after = 0;
        loop {
            let page = client
                .get(&format!("{route}?after={after}&first=100"))
                .map_err(|e| e.message())?;
            for item in page["records"].as_array().ok_or("missing sync records")? {
                let uid = item["record"]["uid"]
                    .as_str()
                    .or_else(|| item["uid"].as_str())
                    .ok_or("missing sync uid")?;
                if live.insert(uid.to_owned(), item.clone()).is_some() {
                    return Err(format!("duplicate {collection}/{uid}"));
                }
            }
            if page.get("next") == Some(&Value::Null) {
                break;
            }
            after = page["next"]
                .as_u64()
                .filter(|n| *n > after)
                .ok_or("invalid sync cursor")?;
        }
        let prefix = format!("content/{collection}/");
        for (path, review) in reviews.iter().filter(|(p, _)| p.starts_with(&prefix)) {
            let record = source(root, path, &reviews)?;
            let item = live.remove(&review.uid);
            if let Some(expected) = transition(review, item.as_ref()).map_err(|why| format!("{path}: {why}"))? {
                pending.push(json!({
                    "collection": collection,
                    "input": {"expect": expected, "record": record},
                    "after": review.after,
                }));
            } else if let Some(item) = item {
                stored.insert(path, item["record"].clone());
            }
        }
        if live.values().any(|item| item["trashed"] != true) {
            return Err(format!(
                "Unreviewed WordPress {collection}. Check spacepress sync status."
            ));
        }
    }
    if !pending.is_empty() && !publish {
        return Err("Run Deploy www manually with sync_content enabled to publish reviewed docs and posts".into());
    }
    println!("{} reviewed content updates", pending.len());
    if !pending.is_empty() {
        publish_updates(client, &pending)?;
        // Read back through the same HTTP API push uses. Never send a second batch on drift.
        return prepare(root, client, false).map_err(|e| format!("Verifying WordPress after sync: {e}"));
    }
    // WordPress normalizes Markdown when storing blocks. Let push check that exact
    // spelling against the site, including any edits made while we were syncing.
    for (path, mut record) in stored {
        let review = &reviews[path];
        if canon::digest(&record) != review.after {
            return Err(format!("{path}: unexpected stored content"));
        }
        let body = record["body"].as_str().map(str::to_string);
        let fields = record["fields"].as_object_mut().ok_or("missing fields")?;
        if path.starts_with("content/docs/") {
            fields.shift_remove("slug");
            fields.shift_remove("parent");
        }
        let text = yaml_out::markdown(&review.uid, fields, body.as_deref());
        fs::write(root.join(path), text).map_err(|e| e.to_string())?;
    }
    Ok(())
}

fn main() -> Result<(), String> {
    let site = "https://spacepress.dev";
    if env::var("GITHUB_ACTIONS").as_deref() != Ok("true") || env::var("SITE_URL").as_deref() != Ok(site) {
        return Err("Only run this in Deploy www".into());
    }
    let client = Client::new(
        site,
        Credential::AppPassword(env::var("SP_APP_PASSWORD").map_err(|_| "missing app password")?),
    )?;
    prepare(
        Path::new("www"),
        &client,
        env::var("SYNC_CONTENT").as_deref() == Ok("true"),
    )
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn only_a_reviewed_predecessor_can_be_replaced() {
        let review = Review {
            uid: "page".into(),
            before: "previous".into(),
            after: "published".into(),
            source: "source".into(),
            allow_create: false,
        };
        let decision = |digest| transition(&review, Some(&json!({"trashed":false, "digest":digest})));
        assert_eq!(decision("previous"), Ok(Some("previous")));
        assert_eq!(decision("published"), Ok(None));
        assert!(decision("edited").is_err());
        assert!(transition(&review, None).is_err());
        let draft = Review {
            allow_create: true,
            ..review
        };
        assert_eq!(transition(&draft, None), Ok(Some("absent")));
        assert!(transition(&draft, Some(&json!({"trashed":true}))).is_err());
        assert!(transition(&draft, Some(&json!({"trashed":false,"refused":"not_representable"}))).is_err());
    }

    #[test]
    fn reviewed_files_keep_their_wordpress_identity_and_hierarchy() {
        let root = Path::new(env!("CARGO_MANIFEST_DIR")).join("www");
        let reviews = reviewed_files(&root).unwrap();
        for (path, review) in &reviews {
            let item = source(&root, path, &reviews).unwrap();
            assert_eq!(item["uid"], review.uid);
            assert_eq!(item["fields"]["status"], "published");
        }
        let item = source(&root, "content/docs/core/schema-and-storage.md", &reviews).unwrap();
        assert_eq!(item["fields"]["slug"], "schema-and-storage");
        assert_eq!(item["fields"]["parent"], reviews["content/docs/core/index.md"].uid);
    }
}
