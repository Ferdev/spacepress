import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { main } from "../../src/cli.ts";
import { allValid, fixture, reparse } from "./helpers.ts";

function run(argv: string[]) {
  let stdout = "";
  let stderr = "";
  return main(argv, { stdout: (s) => (stdout += s), stderr: (s) => (stderr += s) }).then((code) => ({ code, stdout, stderr }));
}

function withDir<T>(use: (dir: string) => Promise<T>): Promise<T> {
  const dir = mkdtempSync(path.join(tmpdir(), "spacepress-blocks-cli-"));
  return use(dir).finally(() => rmSync(dir, { recursive: true, force: true }));
}

test("content writes the markup to --out with a trailing newline and exits 0", () =>
  withDir(async (dir) => {
    const out = path.join(dir, "pricing.html");
    const ok = await run(["content", fixture("pricing.tsx"), "--out", out]);
    assert.equal(ok.code, 0, ok.stderr);
    assert.equal(ok.stdout, "");
    const written = readFileSync(out, "utf8");
    assert.match(written, /^<!-- wp:heading/);
    assert.ok(written.endsWith("-->\n"));
  }));

test("without --out the markup goes to stdout", async () => {
  const ok = await run(["content", fixture("pricing.tsx")]);
  assert.equal(ok.code, 0, ok.stderr);
  assert.match(ok.stdout, /^<!-- wp:heading/);
});

test("an error prints file:line:col diagnostics relative to the cwd, exits 1, and writes nothing", () =>
  withDir(async (dir) => {
    const bad = await run(["content", fixture("styled.tsx"), "--out", path.join(dir, "styled.html")]);
    assert.equal(bad.code, 1);
    assert.match(bad.stderr, /(^|\n)tests\/unit\/fixtures\/styled\.tsx:5:7 style_prop_unsupported: /);
    assert.deepEqual(readdirSync(dir), []);
  }));

test("--json prints the diagnostics as JSON", async () => {
  const json = await run(["content", fixture("styled.tsx"), "--json"]);
  assert.equal(json.code, 1);
  const parsed = JSON.parse(json.stderr) as { code: string; line: number; column: number; file: string }[];
  assert.deepEqual(parsed.map((d) => [d.code, d.file, d.line, d.column]), [["style_prop_unsupported", "tests/unit/fixtures/styled.tsx", 5, 7], ["unmappable_element", "tests/unit/fixtures/styled.tsx", 6, 9]]);
});

test("info diagnostics (an unverified third-party block) show only with --verbose", async () => {
  const quiet = await run(["content", fixture("pricing.tsx")]);
  assert.equal(quiet.stderr, "");
  const verbose = await run(["content", fixture("pricing.tsx"), "--verbose"]);
  assert.match(verbose.stderr, /unverified_block: acme\/testimonials/);
});

test("a missing command or file exits 2 with the usage text", async () => {
  const none = await run([]);
  assert.equal(none.code, 2);
  assert.match(none.stderr, /^usage:/);
  assert.equal((await run(["content"])).code, 2);
});

test("an unknown flag exits 2 and names the flag", async () => {
  const unknown = await run(["content", "x.tsx", "--nope"]);
  assert.equal(unknown.code, 2);
  assert.match(unknown.stderr, /unknown flag --nope/);
});

test("--out followed by another flag has no path: exit 2 and no file named after the flag", () =>
  withDir(async (dir) => {
    const cwd = process.cwd();
    process.chdir(dir);
    try {
      const missing = await run(["content", fixture("pricing.tsx"), "--out", "--json"]);
      assert.equal(missing.code, 2);
      assert.match(missing.stderr, /--out needs a path/);
      assert.deepEqual(readdirSync(dir), []);
    } finally {
      process.chdir(cwd);
    }
  }));

test("a diagnostic from inside a component prints where the component was used", async () => {
  const text = await run(["content", fixture("uses-card.tsx")]);
  assert.match(text.stderr, /card\.tsx:3:10 style_prop_unsupported: .* \(used at tests\/unit\/fixtures\/uses-card\.tsx:7:7\)/);
});

test("the JSON report carries the component's call site as usedAt", async () => {
  const json = await run(["content", fixture("uses-card.tsx"), "--json"]);
  assert.deepEqual((JSON.parse(json.stderr) as { usedAt: unknown }[])[0]!.usedAt, { file: "tests/unit/fixtures/uses-card.tsx", line: 7, column: 7 });
});

test("import promotes the article title and builds editable blocks that Gutenberg reads back", () =>
  withDir(async (dir) => {
    const source = path.join(dir, "article.html");
    const page = path.join(dir, "page.md");
    const input = `<article class="story">
  <h1>News &amp; "notes"</h1>
  <h2 id="start">
    Start <em>here</em> today.
  </h2>
  <p>Read <em>our</em> <a href="/news">updates</a>.</p>
  <img src="/team.jpg" alt="Our team">
  <ul><li>First</li><li>Second</li></ul>
</article>`;
    writeFileSync(source, input);
    const ok = await run(["import", source, "--out", page]);
    assert.equal(ok.code, 0, ok.stderr);
    assert.equal(ok.stdout, "");
    assert.equal(readFileSync(source, "utf8"), input);
    const written = readFileSync(page, "utf8");
    const [front, body] = written.split("\n---\n\n");
    assert.equal(front, '---\ntitle: "News & \\"notes\\""\nstatus: draft');
    const blocks = await reparse(body!);
    assert.equal(allValid(blocks), true);
    assert.deepEqual(blocks.map((b) => b.name), ["core/group"]);
    const article = blocks[0]!;
    assert.equal(article.attributes.tagName, "article");
    assert.equal(article.attributes.className, "story");
    assert.deepEqual(article.inner.map((b) => b.name), ["core/heading", "core/paragraph", "core/image", "core/list"]);
    assert.equal(article.inner[0]!.attributes.anchor, "start");
    assert.equal(article.inner[0]!.attributes.content, "Start <em>here</em> today.");
    assert.equal(article.inner[1]!.attributes.content, 'Read <em>our</em> <a href="/news">updates</a>.');
    assert.equal(article.inner[2]!.attributes.url, "/team.jpg");
    assert.equal(article.inner[2]!.attributes.alt, "Our team");
    assert.deepEqual(article.inner[3]!.inner.map((b) => b.attributes.content), ["First", "Second"]);
  }));

test("import keeps a styled heading when a separate title is supplied and never replaces an existing file", () =>
  withDir(async (dir) => {
    const source = path.join(dir, "story.html");
    const input = '<h1 class="hero">Space<em>fast</em></h1><pre><code>one\n  two</code></pre>';
    writeFileSync(source, input);
    const missing = await run(["import", source]);
    assert.equal(missing.code, 1);
    assert.match(missing.stderr, /--title/);
    const command = ["import", source, "--title", "Our team"];
    const ok = await run(command);
    assert.equal(ok.code, 0, ok.stderr);
    const [heading, code] = await reparse(ok.stdout.split("\n---\n\n")[1]!);
    assert.equal(heading!.attributes.className, "hero");
    assert.equal(heading!.attributes.content, "Space<em>fast</em>");
    assert.equal(code!.attributes.content, "one\n  two");
    const conflict = await run([...command, "--out", source, "--json"]);
    assert.equal(conflict.code, 1);
    assert.equal(JSON.parse(conflict.stderr)[0].code, "output_failed");
    assert.equal(readFileSync(source, "utf8"), input);
  }));

test("import refuses active, unsupported and malformed HTML with locations before writing", () =>
  withDir(async (dir) => {
    const source = path.join(dir, "story.html");
    const out = path.join(dir, "page.md");
    for (const [html, reason] of [
      ["<script>throw new Error()</script>", "<script>"],
      ['<p><span onclick="run()">Click</span></p>', "onclick"],
      ['<p><a href="jav&#x61;script:run()">Link</a></p>', "href"],
      ['<img src="data:text/html,test">', "src"],
      ['<section data-slug="chapter">Chapter</section>', "data-slug"],
      ['<p id="one" id="two">Text</p>', "duplicate-attribute"],
      ['<!-- wp:html -->', "comments"],
    ] as const) {
      writeFileSync(source, `<h1>Title</h1>\n${html}`);
      const result = await run(["import", source, "--json", "--out", out]);
      assert.equal(result.code, 1, html);
      assert.equal(result.stdout, "");
      const errors = JSON.parse(result.stderr) as { line: number; message: string }[];
      assert.equal(errors.some((e) => e.line === 2 && e.message.includes(reason)), true, result.stderr);
      assert.deepEqual(readdirSync(dir), ["story.html"]);
    }
  }));

test("import reads an HTML document title and description and removes only a matching plain heading", () =>
  withDir(async (dir) => {
    const input = path.join(dir, "index.html");
    const document = `<!doctype html>
<html lang="en"><head>
<meta charset="UTF-8">
<title>News &amp; notes</title>
<meta name="description" content="What’s new &amp; next">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
</head><body><article>
<h1>News &amp; notes</h1><p>First entry</p>
</article></body></html>`;
    writeFileSync(input, document);
    const ok = await run(["import", input, "--json"]);
    assert.equal(ok.code, 0, ok.stderr);
    assert.deepEqual(JSON.parse(ok.stderr).map((d: { code: string }) => d.code), ["layout_language"]);
    const [front, body] = ok.stdout.split("\n---\n\n");
    assert.equal(front, '---\ntitle: "News & notes"\ndescription: "What’s new & next"\nstatus: draft');
    const blocks = await reparse(body!);
    assert.equal(allValid(blocks), true);
    assert.deepEqual(blocks[0]!.inner.map((b) => b.name), ["core/paragraph"]);
    assert.equal(blocks[0]!.inner[0]!.attributes.content, "First entry");

    writeFileSync(input, document.replace("<h1>News &amp; notes</h1>", "<h1>Breaking news</h1>"));
    const distinct = await run(["import", input]);
    assert.equal(distinct.code, 0, distinct.stderr);
    const [unchanged, content] = distinct.stdout.split("\n---\n\n");
    assert.equal(unchanged, front);
    const [article] = await reparse(content!);
    assert.equal(article!.inner[0]!.attributes.content, "Breaking news");
  }));

test("document import identifies every unsupported head entry and wrapper attribute", () =>
  withDir(async (dir) => {
    const input = path.join(dir, "index.html");
    writeFileSync(input, `<!doctype html><html dir="rtl"><head>
<title>News</title>
<link rel="stylesheet" href="/theme.css">
<script src="/app.js"></script>
<meta name="robots" content="noindex">
<meta name="viewport" content="width=500">
</head><body onload="start()"><p>Text</p></body></html>`);
    const bad = await run(["import", input, "--json", "--out", path.join(dir, "page.md")]);
    assert.equal(bad.code, 1);
    const errors = JSON.parse(bad.stderr) as { line: number; message: string }[];
    for (const [line, reason] of [[1, "dir"], [3, "<link>"], [4, "<script>"], [5, "robots"], [6, "viewport"], [7, "onload"]] as const) {
      assert.equal(errors.some((e) => e.line === line && e.message.includes(reason)), true, bad.stderr);
    }
    assert.deepEqual(readdirSync(dir), ["index.html"]);
  }));
