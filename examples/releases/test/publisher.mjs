// The PHP integration suite invokes this twice to test the wire format across
// runtimes. Only public keys and signed publications leave the Node process.
import { generateKeyPairSync, createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { signRelease, verifyManifest } from "@spacepress/releases/signing";

function publisher(keyId) {
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  return {
    key: { product: "sample", keyId, status: "active", publicKey: publicKey.export({ type: "spki", format: "pem" }) },
    sign: (releaseId, version, artifacts) =>
      signRelease({ product: "sample", releaseId, version, artifacts }, keyId, privateKey),
  };
}

function artifact(name, extra) {
  return {
    name, mode: "link", url: "https://downloads.example.org/" + name, role: "installer",
    mediaType: "application/octet-stream", size: 12, sha256: createHash("sha256").update(name).digest("hex"),
    ...extra,
  };
}

if (process.argv[2] === "install") {
  const { site, publish } = await import("../scripts/release.mjs");
  const { publication } = await import("../scripts/spacefast-cli.mjs");
  const { distribution } = await import("./distribution.mjs");
  const { origin, credential } = JSON.parse(readFileSync(0, "utf8"));
  const actions = site(origin, credential);
  const input = publication(distribution());
  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  const keyId = "cli-test";
  await actions.setReleasePublisher({
    product: input.product, keyId, status: "active", publicKey: publicKey.export({ type: "spki", format: "pem" }),
  });
  const result = await publish(actions, input, keyId, privateKey);
  const pointer = await actions.promoteRelease({ product: input.product, releaseId: result.releaseId, channel: "stable" });
  process.stdout.write(JSON.stringify(pointer));
} else if (process.argv[2] === "verify") {
  const { manifest, keys, baseUrl } = JSON.parse(readFileSync(0, "utf8"));
  process.stdout.write(JSON.stringify(verifyManifest(manifest, { product: "sample", releaseId: "new", baseUrl, keys })));
} else {
  const first = publisher("first");
  const second = publisher("second");
  const wasm = { role: "compiler", abi: "wasm:1" };
  const assets = [
    artifact("new.wasm", { ...wasm, requires: ["host:2", "files"] }),
    artifact("app.tar.gz", { updater: "tauri", platform: { os: "linux", architecture: "x86_64" },
      signature: Buffer.from("untrusted comment: fixture\n" + "A".repeat(220)).toString("base64") }),
    artifact("app.zip", { updater: "sparkle", platform: { os: "darwin", architecture: "arm64" },
      signature: Buffer.alloc(64, 1).toString("base64"), build: "201" }),
    artifact("app.exe", { updater: "electron", platform: { os: "windows", architecture: "x64" },
      sha512: Buffer.alloc(64, 2).toString("base64") }),
  ];
  process.stdout.write(JSON.stringify({
    first: first.key, second: second.key,
    old: first.sign("old", "1.5.0", [artifact("old.wasm", wasm)]),
    retired: first.sign("later", "1.6.0", [artifact("later.wasm", wasm)]),
    next: second.sign("new", "2.0.0", assets),
    beta: second.sign("beta", "2.1.0-beta.1", assets),
  }));
}
