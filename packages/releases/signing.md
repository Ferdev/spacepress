# Publisher signatures

Use `@spacepress/releases/signing` in Node.js for CI and update clients. The same Ed25519 verifier runs in the SpacePress publication action. The site stores public keys only. Keep the private key in your build system or signing service and distribute the public key to update clients independently of the release website.

## Enroll a product

Generate an Ed25519 key pair in your signing system. Use a PEM-encoded SPKI public key, the format Node emits for `publicKey.export({ type: "spki", format: "pem" })`. Register the public key through the authenticated admin action.

```js
const publisher = {
  product: "demo", keyId: "release-a", publicKey: publicKeyPem, status: "active",
};
await client.actions.setReleasePublisher(publisher);
```

The first registration requires signatures for all subsequent publications of that product. Existing unsigned releases remain available for manual downloads. Automated update resolution and native feeds always require signed releases.

## Sign in CI

Prepare the complete publication input, including native updater metadata. Sign only after calculating artifact hashes and byte sizes. The signing helper accepts an Ed25519 private KeyObject or PEM string or buffer. The resulting object contains the original publication input and its proof.

```js
import { signRelease } from "@spacepress/releases/signing";

const signed = signRelease(input, "release-a", privateKey);
await client.actions.publishRelease(signed);
```

A proof contains `keyId` and a standard base64 Ed25519 `signature`. It authenticates the product, release ID, version, key ID and ordered artifacts. Each artifact binds its filename, role, content type, size, SHA-256, delivery mode, platform, ABI, capabilities, native updater data and direct-link URL. Site-generated URLs are checked against the trusted site base. Internal file IDs and private proxy origins are omitted. For an external signer, use the exact UTF-8 bytes from the fixed field order in the package's `payload` function. Publication time and rollout policy belong to the site.

## Verify on the client

Start with a locally trusted product, site base URL, key ring and selected release ID. Use the complete version manifest. A filtered artifact list cannot validate a signature over the full release.

```js
import { verifiedArtifacts } from "@spacepress/releases/signing";
import { selectArtifact } from "@spacepress/releases/policy";

const artifacts = verifiedArtifacts(manifest, {
  product: "demo", releaseId: selectedId, baseUrl: "https://downloads.example.org",
  keys: trustedPublishers,
});
if (!artifacts) throw new Error("Untrusted release.");
const asset = selectArtifact(artifacts, {
  os: "linux", architecture: "amd64", role: "compiler",
  abi: "wasm:1", capabilities: ["host:2", "files"],
});
if (!asset) throw new Error("No compatible compiler.");
```

Use the same shape for each entry of `trustedPublishers` as for `publisher` above. Do not copy trust settings from the response. Pin the resolved manifest and check the downloaded bytes against the signed descriptor's size and SHA-256 before installation. Check your platform's code signature as well. A valid older signature can be replayed. Keep a local version floor if unintended downgrades must be refused.

## Rotate a key

1. Register a second active key with a fresh ID. Distribute its public key to clients while the first key is still trusted.
2. Sign a release with the new key and verify that clients accept it.
3. Call `setReleasePublisher({ product: "demo", keyId: "release-a", status: "retired" })` on the generated client's actions. Retirement stops new publications and preserves verification of older releases.
4. For a compromised key, set its status to `"revoked"` on the site and distribute the revocation to clients. Retired keys cannot be reactivated. Revocation is final for a key ID. The client verifier rejects revoked, unknown and ambiguous keys. Until a client receives its updated trust settings it cannot independently know that a key was revoked.

Keys are scoped by product and ID. Each product can assign a given public key only one ID, even after revocation. Keep signing keys separate from native Tauri, Sparkle and OS code-signing keys.
