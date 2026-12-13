import { test } from "node:test";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { compareVersions, inRollout, selectArtifact, validVersion } from "@spacepress/releases/policy";

// Node can strip TypeScript in this checkout, but refuses to do so under node_modules.
test("a Node consumer needs no TypeScript loader", () => {
  const script = 'import { compareVersions } from "@spacepress/releases/policy"; console.log(compareVersions("1.0.0", "1.1.0"));';
  const output = execFileSync(process.execPath, ["--no-experimental-strip-types", "--input-type=module", "-e", script], {
    cwd: import.meta.dirname, encoding: "utf8",
  });
  assert.equal(output.trim(), "-1");
});

test("SemVer ordering includes prereleases, ignores builds and preserves arbitrary precision", () => {
  const versions = [
    "1.0.0-alpha", "1.0.0-alpha.1", "1.0.0-alpha.beta", "1.0.0-beta", "1.0.0-beta.2",
    "1.0.0-beta.11", "1.0.0-rc.1", "1.0.0", "1.0.1", "1.1.0", "2.0.0", "10.0.0",
    "9007199254740992.0.0", "9007199254740993.0.0",
  ];
  for (let i = 1; i < versions.length; i++) {
    assert.equal(compareVersions(versions[i - 1], versions[i]), -1);
    assert.equal(compareVersions(versions[i], versions[i - 1]), 1);
  }
  assert.equal(compareVersions("0.0.0+build.002", "0.0.0+build.003"), 0);
  assert.equal(compareVersions("1.2.3-00-x+00", "1.2.3-00-x"), 0);
  assert.equal(compareVersions("1.2.3-RC", "1.2.3-rc"), -1);
});

test("strict versions reject incomplete, padded or malformed input", () => {
  for (const value of [
    "", "0.0", "v1.2.3", "1.2.3.4", "1.2.03", "01.2.3", "1.2.3-", "1.2.3-alpha.01",
    "1.2.3+build..1", "1.2.3+", "1.2.3+a+b", "1.2.3-a..b", "1.2.3-bad_tag", "1.2.3\n",
  ]) {
    assert.equal(validVersion(value), false, value);
    assert.throws(() => compareVersions(value, "0.0.0"), /semantic versions/);
  }
});

test("rollout cohorts are stable, monotone and scoped to product and channel", () => {
  // SHA-256("sample/stable/local") starts with 223b728f, or 13.372% of the 32-bit range.
  const allowed = (percent) => inRollout("sample", "stable", "local", percent);
  assert.deepEqual([0, 13, 14, 50, 100].map(allowed), [false, false, true, true, true]);
  assert.equal(inRollout("sample", "beta", "local", 50), false);
  assert.equal(inRollout("other", "stable", "local", 50), false);
  assert.equal(inRollout("sample", "stable", "", 99), false);
  assert.equal(inRollout("sample", "stable", "", 100), true);
  assert.equal(allowed(101), false);
});

const platform = { os: "linux", architecture: "amd64" };
const portable = { name: "portable", role: "installer" };
const linux = { ...portable, name: "linux", platform };
const musl = { ...portable, name: "musl", platform: { ...platform, libc: "musl" } };
const v3 = { ...portable, name: "v3", platform: { ...musl.platform, variant: "v3" } };
const assets = [portable, linux, musl, v3];

test("choose the most specific compatible target and preserve publisher order for ties", () => {
  assert.equal(selectArtifact(assets, {}), portable);
  assert.equal(selectArtifact(assets, { ...platform, architecture: "arm64" }), portable);
  assert.equal(selectArtifact(assets, { ...platform, os: "darwin" }), portable);
  assert.equal(selectArtifact(assets, platform), linux);
  assert.equal(selectArtifact(assets, musl.platform), musl);
  assert.equal(selectArtifact([v3, ...assets], v3.platform), v3);
  assert.equal(selectArtifact([linux, { ...linux, name: "second" }], platform), linux);
  assert.equal(selectArtifact([musl], platform), null);
  assert.equal(selectArtifact(assets, { ...platform, role: "compiler" }), null);
});

test("the ABI and every required runtime capability must match", () => {
  const abi = { ...linux, abi: "wasm-1" };
  const host = { ...abi, requires: ["spacepress.host:2", "stream:v1"] };
  const target = { ...platform, abi: "wasm-1" };
  assert.equal(selectArtifact([host], platform), null);
  assert.equal(selectArtifact([linux], target), null);
  assert.equal(selectArtifact([host], { ...target, abi: "wasm-2", capabilities: host.requires }), null);
  assert.equal(selectArtifact([host, abi], { ...target, capabilities: ["stream:v1"] }), abi);
  assert.equal(selectArtifact([abi, host], { ...target, capabilities: [...host.requires, "extra"] }), host);
});

test("native updater feeds select only their format", () => {
  const tauri = { ...linux, updater: "tauri" };
  assert.equal(selectArtifact([tauri, portable], platform), portable);
  assert.equal(selectArtifact([linux, tauri], { ...platform, updater: "tauri" }), tauri);
  assert.equal(selectArtifact([linux, tauri], { ...platform, updater: "electron" }), null);
});
