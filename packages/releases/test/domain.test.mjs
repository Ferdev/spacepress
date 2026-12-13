import { test } from "node:test";
import assert from "node:assert/strict";
import { isSlug, publicArtifact, validArtifact } from "@spacepress/releases/domain";

const base = "https://example.org/releases/demo/versions/r1";
const artifact = {
  name: "demo-1.0+build.zip", role: "installer", mediaType: "application/zip", size: 12,
  sha256: "a".repeat(64), mode: "proxy", url: "https://origin.example.org/demo.zip",
};

test("only portable release path segments are accepted", () => {
  for (const id of ["demo", "cli-linux_64", "a".repeat(64)]) assert.equal(isSlug(id), true);
  for (const id of ["", "A", "../r1", "demo/other", "a".repeat(65)]) assert.equal(isSlug(id), false);
});

test("one delivery source, safe attachment metadata and a bounded spool", () => {
  const { url, ...rest } = artifact;
  assert.equal(validArtifact({ ...rest, mode: "file", fileId: 7 }), true);
  assert.equal(validArtifact({ ...artifact, size: 256 * 1024 * 1024 }), true);
  assert.equal(validArtifact({ ...artifact, mode: "link", size: 2 ** 32 }), true);
  for (const patch of [
    { mode: "file" }, { fileId: 7 }, { url: undefined }, { mode: "other" },
    { url: "https://example.org:99999/demo" }, { url: "https://../x" }, { url: "https://.example.org/demo" },
    { url: "http://example.org/asset" }, { url: "https://user:password@example.org/asset" },
    { url: "https://example.org\\@other.example.org/asset" }, { url: "javascript:alert(1)" },
    { name: "../demo.zip" }, { name: "bad\r\nname" }, { role: "" }, { mediaType: "application" },
    { size: -1 }, { size: 2.5 }, { size: 256 * 1024 * 1024 + 1 }, { sha256: "abcdef" },
    { platform: { os: "linux", architecture: "amd64", libc: "../lib" } },
  ]) assert.equal(validArtifact({ ...artifact, ...patch }), false, JSON.stringify(patch));
});

test("only direct links publish the source, and platform descriptors preserve target details", () => {
  const platform = { os: "linux", architecture: "amd64", libc: "musl" };
  const expected = {
    name: artifact.name, role: artifact.role, scope: "portable", mode: "proxy",
    descriptor: {
      mediaType: artifact.mediaType, digest: "sha256:" + artifact.sha256, size: artifact.size,
      urls: [base + "/downloads/" + artifact.sha256 + "/" + artifact.name],
    },
  };
  const published = (asset) => JSON.parse(JSON.stringify(publicArtifact(base, asset)));
  assert.deepEqual(published(artifact), expected);
  const { url, ...rest } = artifact;
  assert.deepEqual(published({ ...rest, mode: "file", fileId: 7 }), { ...expected, mode: "file" });
  assert.deepEqual(published({ ...artifact, mode: "link", platform }), {
    ...expected, mode: "link", scope: "platform", platforms: [platform], descriptor: { ...expected.descriptor, urls: [url] },
  });
});
