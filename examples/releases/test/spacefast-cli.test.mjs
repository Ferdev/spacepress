import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { isSlug, publicArtifact, validArtifact } from "../sp/lib/domain.spacepress.ts";
import { selectArtifact } from "../sp/lib/policy.js";
import { publication } from "../scripts/spacefast-cli.mjs";
import { distribution } from "./distribution.mjs";
import { site } from "../scripts/release.mjs";

const script = fileURLToPath(new URL("../scripts/spacefast-cli.mjs", import.meta.url));

test("the CLI emits only unsigned publication fields in stable target order", () => {
  const source = distribution();
  const result = spawnSync(process.execPath, [script, "-"], { input: JSON.stringify(source), encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  const { artifacts, ...identity } = JSON.parse(result.stdout);
  assert.deepEqual(identity, { product: "spacefast-cli", releaseId: "v1-2-3", version: "1.2.3" });
  assert.equal(isSlug(identity.releaseId), true);
  assert.deepEqual(artifacts.map((a) => a.platform), [
    { os: "darwin", architecture: "arm64" }, { os: "darwin", architecture: "amd64" },
    { os: "linux", architecture: "arm64" }, { os: "linux", architecture: "amd64" },
    { os: "windows", architecture: "amd64" },
  ]);
  for (const asset of artifacts) assert.equal(validArtifact(asset), true);
  const linux = selectArtifact(artifacts, { role: "cli", os: "linux", architecture: "amd64" });
  const { name, url, size, sha256 } = source.files["linux-x64"];
  assert.deepEqual(linux, {
    name, role: "cli", mediaType: "application/gzip", platform: { os: "linux", architecture: "amd64" },
    mode: "link", url, size, sha256,
  });
});

test("proxy delivery retains the archive checksum and exposes only the verified download URL", () => {
  const source = distribution();
  const result = spawnSync(process.execPath, [script, "--mode", "proxy", "-"], { input: JSON.stringify(source), encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  const { artifacts } = JSON.parse(result.stdout);
  const base = "https://example.org/releases/spacefast-cli/versions/v1-2-3";
  for (const asset of artifacts) {
    assert.equal(validArtifact(asset), true);
    assert.equal(asset.mode, "proxy");
    const origin = Object.values(source.files).find((file) => file.name === asset.name);
    assert.equal(asset.url, origin.url);
    assert.deepEqual(publicArtifact(base, asset).descriptor, {
      mediaType: "application/gzip", digest: "sha256:" + origin.sha256, size: origin.size,
      urls: [`${base}/downloads/${origin.sha256}/${origin.name}`],
    });
  }
  source.files["linux-x64"].size = 256 * 1024 * 1024 + 1;
  assert.throws(() => publication(source, "proxy"), /proxy limit/);
  assert.equal(publication(source).artifacts[3].size, 256 * 1024 * 1024 + 1);
});

test("rejects unrecognized versions, formats, delivery modes and target sets", () => {
  const source = distribution();
  assert.throws(() => publication(source, "file"), /mode/);
  assert.throws(() => publication({ ...source, format: "spacefast.cli.distribution.v2" }), /distribution-v1/);
  for (const version of [null, 1, "v1.2.3", "1.2.03", "1.2.3-rc.1", "1.2", "1.2.3/path", "1".repeat(60) + ".2.3"]) {
    assert.throws(() => publication({ ...source, version }), /version such as/);
  }
  const { "linux-x64": linux, ...rest } = source.files;
  for (const files of [null, rest, { ...rest, "linux-386": linux }, { ...source.files, extra: linux }]) {
    assert.throws(() => publication({ ...source, files }), /target matrix/);
  }
});

test("rejects inconsistent archives, malformed digests and noncanonical URLs", () => {
  const source = distribution();
  const windows = source.files["windows-x64"];
  for (const patch of [
    { platform: "linux" }, { arch: "arm64" }, { entrypoint: "spacefast" }, { compression: "zip" },
    { name: "../spacefast-windows-x64.tar.gz" }, { size: 0 }, { size: 1.25 }, { size: 2 ** 53 },
    { sha256: [windows.sha256] }, { sha256: "a".repeat(63) }, { entrypointSha256: "g".repeat(64) }, { payloadId: null },
    { url: windows.url.replace("github.com", "github.com.example.org") },
    { url: windows.url.replace("spacefast/cli", "other/cli") },
    { url: windows.url.replace("v1.2.3", "v1.2.2") }, { url: windows.url + "?other" },
    { url: windows.url.replace("windows-x64", "linux-arm64") },
  ]) {
    const files = { ...source.files, "windows-x64": { ...windows, ...patch } };
    assert.throws(() => publication({ ...source, files }), /windows-x64/);
  }
});

test("invalid local file input fails with no publication on stdout", () => {
  const input = fileURLToPath(new URL("../package.json", import.meta.url));
  const result = spawnSync(process.execPath, [script, input], { encoding: "utf8" });
  assert.equal(result.status, 1);
  assert.equal(result.stdout, "");
  assert.match(result.stderr, /distribution-v1/);
});

test("a publication cannot redirect the site credentials through the configured origin", () => {
  for (const origin of ["http://downloads.example.org", "https://name@downloads.example.org", "https://downloads.example.org/path", "https://downloads.example.org?next=elsewhere"]) {
    assert.throws(() => site(origin, "test:local"), /DOWNLOADS_ORIGIN/);
  }
  assert.throws(() => site("https://downloads.example.org", ""), /DOWNLOADS_AUTH/);
});
