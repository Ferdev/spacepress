import assert from "node:assert/strict";
import { generateKeyPairSync } from "node:crypto";
import test from "node:test";
import { publicArtifact } from "@spacepress/releases/domain";
import { selectArtifact } from "@spacepress/releases/policy";
import { verifiedArtifacts, signRelease, validPublicKey, verifyManifest, verifyRelease } from "@spacepress/releases/signing";

function publisher(keyId) {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  const key = { product: "demo", keyId, publicKey: publicKey.export({ type: "spki", format: "pem" }), status: "active" };
  return { key, privateKey };
}

const input = {
  product: "demo", releaseId: "r1", version: "1.0.0",
  artifacts: [
    { name: "cli.zip", role: "installer", mode: "link", url: "https://downloads.example.org/cli.zip",
      platform: { architecture: "amd64", os: "linux", libc: "musl" }, mediaType: "application/zip", size: 23, sha256: "a".repeat(64),
      abi: "cli:1", requires: ["host:2"], updater: "tauri", signature: "native-signature" },
    { name: "module.wasm", role: "compiler", mode: "proxy", url: "https://private.example.org/module",
      mediaType: "application/wasm", size: 32, sha256: "b".repeat(64) },
    { name: "app.dmg", role: "installer", mode: "file", fileId: 7, mediaType: "application/octet-stream",
      size: 56, sha256: "c".repeat(64), updater: "sparkle", signature: "sparkle-signature", build: "124" },
  ],
};

const baseUrl = "https://example.org/site";
function manifest(release) {
  const { product, releaseId, version, proof } = release;
  const base = baseUrl + "/releases/" + product + "/versions/" + releaseId;
  return JSON.parse(JSON.stringify({
    format: "releases.v1", product, releaseId, version, proof,
    artifacts: release.artifacts.map((asset) => publicArtifact(base, asset)),
  }));
}

test("publisher signature covers the ordered artifact metadata independently of object field order", () => {
  const { key, privateKey } = publisher("release");
  const signed = signRelease(input, key.keyId, privateKey.export({ format: "pem", type: "pkcs8" }));
  assert.equal(verifyRelease(input, key.publicKey), false);
  assert.equal(verifyRelease(signed, key.publicKey), true);
  assert.equal(verifyRelease(signed, key.publicKey.replaceAll("\n", "\r\n")), true);
  const reordered = structuredClone(signed);
  reordered.artifacts[0].platform = { os: "linux", libc: "musl", architecture: "amd64" };
  assert.equal(verifyRelease(reordered, key.publicKey), true);
  assert.equal(verifyRelease({ ...signed, artifacts: signed.artifacts.toReversed() }, key.publicKey), false);
  assert.equal(verifyRelease({ ...signed, proof: { ...signed.proof, keyId: "another" } }, key.publicKey), false);
  assert.equal(verifyRelease({ ...signed, proof: { ...signed.proof, signature: signed.proof.signature + "!" } }, key.publicKey), false);
  assert.equal(verifyRelease(signed, publisher("release").key.publicKey), false);
  const ec = generateKeyPairSync("ec", { namedCurve: "P-256" });
  assert.equal(validPublicKey(ec.publicKey.export({ type: "spki", format: "pem" })), false);
  assert.throws(() => signRelease(input, key.keyId, ec.privateKey), /Ed25519/);
});

test("manifest verification checks pins, rotation, revocation and product isolation", () => {
  const first = publisher("first");
  const second = publisher("second");
  const trust = { product: "demo", releaseId: "r1", baseUrl, keys: [first.key, second.key] };
  const old = manifest(signRelease(input, first.key.keyId, first.privateKey));
  const next = manifest(signRelease(input, second.key.keyId, second.privateKey));
  assert.equal(verifyManifest(old, trust), true);
  assert.equal(verifyManifest(next, trust), true);
  for (const patch of [{ product: "other" }, { releaseId: "r2" }, { baseUrl: "https://other.example" },
    { keys: [] }, { keys: [first.key, first.key] }, { keys: [{ ...first.key, product: "other" }] }]) {
    assert.equal(verifyManifest(old, { ...trust, ...patch }), false);
  }
  first.key.status = "retired";
  assert.equal(verifyManifest(old, trust), true);
  first.key.status = "revoked";
  assert.equal(verifyManifest(old, trust), false);
  assert.equal(verifyManifest(next, trust), true);
});

test("changing a public descriptor, compatibility or delivery location invalidates the signed manifest", () => {
  const { key, privateKey } = publisher("publisher");
  const trust = { product: "demo", releaseId: "r1", baseUrl, keys: [key] };
  const original = manifest(signRelease(input, key.keyId, privateKey));
  for (const mutate of [
    (m) => { delete m.proof; },
    (m) => { m.version = "2.0.0"; },
    (m) => { m.artifacts[0].descriptor.urls[0] = "https://another.example.org/cli.zip"; },
    (m) => { m.artifacts[1].descriptor.urls[0] = "https://another.example.org/module"; },
    (m) => { m.artifacts[1].descriptor.urls.push("https://another.example.org/module"); },
    (m) => { m.artifacts[0].descriptor.digest = "sha256:" + "d".repeat(64); },
    (m) => { m.artifacts[0].descriptor.size++; },
    (m) => { m.artifacts[0].abi = "cli:2"; },
    (m) => { m.artifacts[0].requires = []; },
    (m) => { m.artifacts[0].signature = "other"; },
    (m) => { m.artifacts[0].platforms[0].libc = "gnu"; },
    (m) => { m.artifacts[0].platforms.push({ os: "darwin", architecture: "arm64" }); },
    (m) => { m.artifacts[1].mode = "file"; },
    (m) => { m.artifacts[2].build = "125"; },
  ]) {
    const changed = structuredClone(original);
    mutate(changed);
    assert.equal(verifyManifest(changed, trust), false, String(mutate));
  }
});

test("clients resolve only verified artifacts with the same platform policy as the server", () => {
  const { key, privateKey } = publisher("publisher");
  const trust = { product: "demo", releaseId: "r1", baseUrl, keys: [key] };
  const doc = manifest(signRelease(input, key.keyId, privateKey));
  const assets = verifiedArtifacts(doc, trust);
  const target = { role: "installer", os: "linux", architecture: "amd64", libc: "musl", abi: "cli:1", capabilities: ["host:2"] };
  assert.equal(selectArtifact(assets, target).url, input.artifacts[0].url);
  assert.equal(selectArtifact(assets, { ...target, os: "windows" }), null);
  assert.equal(selectArtifact(assets, { role: "compiler" }).url, doc.artifacts[1].descriptor.urls[0]);
  doc.artifacts[0].platforms[0].os = "windows";
  assert.equal(verifiedArtifacts(doc, trust), null);
});
