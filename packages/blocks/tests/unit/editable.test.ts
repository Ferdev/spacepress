import assert from "node:assert/strict";
import { mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";
import { runInNewContext } from "node:vm";
import { Window } from "happy-dom";
import { main } from "../../src/cli.ts";
import { editableProject } from "../../src/compiler/editable.ts";

async function setup(t: TestContext) {
  const dir = await mkdtemp(join(tmpdir(), "spacepress-import-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const assets = join(dir, "public");
  await mkdir(assets);
  const entry = join(assets, "index.html");
  const out = join(dir, "site");
  return { dir, assets, entry, out };
}

test("dry runs report editable fields and skipped code without creating output, and never overwrite a project", async (t) => {
  const { dir, assets, entry, out } = await setup(t);
  await writeFile(entry, `<title>Demo</title><script>throw new Error()</script>
    <header>Navigation</header><main><h1>One &amp; two</h1>
    <section onclick="go()"><img src="/cover.jpg" alt=""><a href="/news">Read</a></section></main>`);
  let stdout = "";
  const result = await main(["editable", entry, "--assets", assets, "--dry-run", "--json"], {
    stdout: (data) => { stdout += data; }, stderr: (error) => assert.fail(error),
  });
  assert.equal(result, 0);
  assert.deepEqual(JSON.parse(stdout), {
    title: "Demo", blocks: 2, fields: 5, dryRun: true,
    warnings: ["Skipped inline, module or external scripts. Review interactions before publishing.", "Omitted unsupported attributes or inline event handlers."],
  });
  assert.deepEqual(await readdir(dir), ["public"]);
  await editableProject(entry, { out, assets });
  const doc = join(out, "sp/app/page.md");
  assert.equal(await readFile(doc, "utf8"), '---\ntitle: "Demo"\n---\n\n<Section1 headline="One &amp; two" />\n\n<Section2 image="/cover.jpg" imageAlt="" linkUrl="/news" linkLabel="Read" />\n');
  await writeFile(doc, "Edited locally");
  await assert.rejects(editableProject(entry, { out, assets }), { code: "EEXIST" });
  assert.equal(await readFile(doc, "utf8"), "Edited locally");
  await writeFile(entry, "<main><img src='javascript:alert(1)'></main>");
  await assert.rejects(editableProject(entry, { dryRun: true }), /No editable content/);
});

test("copies public assets only and restores direct children and independent IDs after duplicate", async (t) => {
  const { dir, assets, entry, out } = await setup(t);
  await writeFile(entry, '<body class="show" data-theme="ink"><main><section id="first">Hello</section></main></body>');
  await writeFile(join(assets, "cover.jpg"), "public");
  await writeFile(join(assets, ".hidden.js"), "hidden");
  await writeFile(join(dir, "local.js"), "private");
  await symlink(join(dir, "local.js"), join(assets, "linked.js"));
  await editableProject(entry, { assets, out });
  assert.deepEqual((await readdir(join(out, "public"))).sort(), ["cover.jpg", "spacepress-layout.js"]);
  const window = new Window();
  t.after(() => window.close());
  const { document } = window;
  const section = '<section data-slug="first" aria-labelledby="heading"><h2 id="heading">Hello</h2></section>';
  document.body.innerHTML = '<div class="sp-import"><main><h1 class="wp-block-post-title">Home</h1><div class="wp-block-post-content">' + section.repeat(2) + '</div></main></div>';
  runInNewContext(await readFile(join(out, "public/spacepress-layout.js"), "utf8"), { document });
  assert.equal(document.body.className, "show");
  assert.equal(document.body.dataset.theme, "ink");
  const items = Array.from(document.querySelectorAll("body > main > section"));
  assert.deepEqual(items.map((node) => node.getAttribute("data-slug")), ["first", "first-2"]);
  assert.equal(items[1]!.getAttribute("aria-labelledby"), "heading-2");
  assert.equal(items[1]!.querySelector("h2")?.id, "heading-2");
});
