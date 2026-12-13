import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { registerHooks } from "node:module";
import { test } from "node:test";

// SpacePress provides this constructor only in compiled handlers.
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (specifier !== "spacepress/server") return next(specifier, context);
    const source = `export class HttpError extends Error {
      constructor(status, code, message) { super(message); this.status = status; this.code = code; }
    }`;
    return { shortCircuit: true, url: "data:text/javascript," + encodeURIComponent(source) };
  },
});
const { nativeFeed, validNative } = await import("../sp/lib/feeds.spacepress.ts");
hooks.deregister();

const version = "1.2.3";
const date = "2026-03-01T04:05:06.000Z";
const url = "https://downloads.example.org/demo.zip?a=1&b=2";
const file = {
  mode: "link", url, name: "demo.zip", size: 4, role: "installer", mediaType: "application/zip",
  sha256: createHash("sha256").update("demo").digest("hex"),
};
const sha512 = createHash("sha512").update("demo").digest("base64");
const signature = Buffer.alloc(64, 1).toString("base64");
const minisign = Buffer.from(
  "untrusted comment: test\n" + Buffer.alloc(74).toString("base64") + "\ntrusted comment: timestamp:0\n" + signature,
).toString("base64");

test("Tauri's dynamic response embeds the signature file contents", () => {
  const asset = { ...file, updater: "tauri", signature: minisign };
  const result = nativeFeed("tauri", version, date, asset, url);
  assert.equal(result.headers["Content-Type"], "application/json");
  assert.deepEqual(JSON.parse(result.body), { version, pub_date: date, url, signature: minisign });
});

test("Sparkle distinguishes CFBundleVersion from the display version and escapes XML", () => {
  const asset = { ...file, updater: "sparkle", signature, build: "153.1" };
  const result = nativeFeed("sparkle", "1.2 & <beta>", date, asset, url);
  assert.equal(result.headers["Content-Type"], "application/rss+xml; charset=utf-8");
  assert.match(result.body, /<sparkle:version>153\.1<\/sparkle:version>/);
  assert.match(result.body, /<sparkle:shortVersionString>1\.2 &amp; &lt;beta&gt;<\/sparkle:shortVersionString>/);
  assert.match(result.body, /<pubDate>Sun, 01 Mar 2026 04:05:06 \+0000<\/pubDate>/);
  assert.ok(result.body.includes('<enclosure url="https://downloads.example.org/demo.zip?a=1&amp;b=2"' +
    ' sparkle:edSignature="' + signature + '" length="4" type="application/octet-stream"/>'));
});

test("Electron includes the modern file descriptor and legacy fields in YAML", () => {
  const asset = { ...file, updater: "electron", sha512 };
  const result = nativeFeed("electron", version, date, asset, url);
  assert.equal(result.headers["Content-Type"], "application/yaml");
  assert.equal(result.body, `version: "1.2.3"
files:
  - url: "${url}"
    sha512: "${sha512}"
    size: 4
path: "${url}"
sha512: "${sha512}"
releaseDate: "${date}"
`);
});

test("native metadata is optional, but mismatched or incomplete feeds cannot be published or served", () => {
  assert.equal(validNative(file), true);
  for (const fields of [
    { signature }, { sha512 }, { build: "153" }, { updater: "unknown" },
    { updater: "electron" }, { updater: "electron", sha512: "0".repeat(128) },
    { updater: "electron", sha512, signature },
    { updater: "sparkle", signature }, { updater: "sparkle", build: "153" },
    { updater: "sparkle", signature, build: "<invalid>" },
    { updater: "tauri", signature: url }, { updater: "tauri", signature: minisign, sha512 },
  ]) {
    const asset = { ...file, ...fields };
    assert.equal(validNative(asset), false);
    assert.throws(() => nativeFeed(fields.updater ?? "electron", version, date, asset, url), { status: 404 });
  }
  assert.throws(() => nativeFeed("tauri", version, date, { ...file, updater: "electron", sha512 }, url), { status: 404 });
});
