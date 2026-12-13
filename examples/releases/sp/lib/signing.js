// Plain ESM so the publisher and updater run in Node without a TypeScript loader.
// SpacePress compiles the same verifier into the site's PHP publication action.
import { Buffer } from "node:buffer";
import { createPrivateKey, sign, verify } from "node:crypto";

// Ed25519 SPKI is exactly the RFC 8410 prefix and 32 key bytes, in canonical base64.
export function validPublicKey(publicKey) {
  return typeof publicKey === "string" &&
    /^-----BEGIN PUBLIC KEY-----\r?\nMCowBQYDK2VwAyEA[A-Za-z0-9+/]{42}[AEIMQUYcgkosw048]=\r?\n-----END PUBLIC KEY-----\r?\n?$/.test(publicKey);
}

// Explicit field order makes the input independent of request and database key ordering.
// For mirrored bytes the digest identifies the content. Neither bucket IDs nor private
// upstream URLs belong in the public signed record.
function payload(input, keyId) {
  return Buffer.from(JSON.stringify({
    format: "spacepress.release.ed25519.v1",
    keyId, product: input.product, releaseId: input.releaseId, version: input.version,
    artifacts: input.artifacts.map((asset) => ({
      name: asset.name, role: asset.role, mediaType: asset.mediaType,
      size: asset.size, sha256: asset.sha256, mode: asset.mode,
      url: asset.mode === "link" ? asset.url : null,
      platform: asset.platform ? {
        os: asset.platform.os, architecture: asset.platform.architecture,
        libc: asset.platform.libc ?? null, variant: asset.platform.variant ?? null,
      } : null,
      abi: asset.abi ?? null, requires: asset.requires ?? [],
      updater: asset.updater ?? null, signature: asset.signature ?? null,
      sha512: asset.sha512 ?? null, build: asset.build ?? null,
    })),
  }));
}

export function signRelease(input, keyId, privateKey) {
  const key = typeof privateKey === "string" || Buffer.isBuffer(privateKey) ? createPrivateKey(privateKey) : privateKey;
  if (key.type !== "private" || key.asymmetricKeyType !== "ed25519") throw new Error("Provide an Ed25519 private key.");
  const signature = sign(null, payload(input, keyId), key).toString("base64");
  return { ...input, proof: { keyId, signature } };
}

export function verifyRelease(input, publicKey) {
  const proof = input.proof;
  if (!proof || !validPublicKey(publicKey) || typeof proof.keyId !== "string" || !proof.keyId ||
      typeof proof.signature !== "string" || !/^[A-Za-z0-9+/]{85}[AQgw]==$/.test(proof.signature)) return false;
  try {
    return verify(null, payload(input, proof.keyId), publicKey, Buffer.from(proof.signature, "base64"));
  } catch {
    return false;
  }
}

// Caller supplies the product, selected ID, site and key ring independently of the
// untrusted response. Never use public keys suggested by the manifest itself.
export function verifiedArtifacts(manifest, { product, releaseId, baseUrl, keys }) {
  try {
    if (manifest.format !== "releases.v1" || manifest.product !== product ||
        manifest.releaseId !== releaseId || !Array.isArray(manifest.artifacts) ||
        manifest.artifacts.length === 0 || !manifest.proof) return null;
    const matches = keys.filter((key) => key.product === product && key.keyId === manifest.proof.keyId);
    if (matches.length !== 1 || !["active", "retired"].includes(matches[0].status)) return null;
    const site = new URL(baseUrl);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(site.hostname);
    if (site.username || site.password || site.search || site.hash ||
        (site.protocol !== "https:" && !(local && site.protocol === "http:"))) return null;
    const base = site.href.replace(/\/$/, "") + "/releases/" + product + "/versions/" + releaseId;
    const artifacts = [];
    for (const asset of manifest.artifacts) {
      const { digest, mediaType, size, urls } = asset.descriptor;
      if (!Array.isArray(urls) || urls.length !== 1 || typeof urls[0] !== "string" ||
          typeof digest !== "string" || !/^sha256:[a-f0-9]{64}$/.test(digest) ||
          !Number.isSafeInteger(size) || size < 0) return null;
      const sha256 = digest.slice(7);
      if (asset.mode === "link") {
        const link = new URL(urls[0]);
        if (link.protocol !== "https:" || link.username || link.password) return null;
      } else if ((asset.mode !== "file" && asset.mode !== "proxy") ||
                 urls[0] !== base + "/downloads/" + sha256 + "/" + asset.name) return null;
      if (asset.scope === "platform") {
        if (!Array.isArray(asset.platforms) || asset.platforms.length !== 1 || !asset.platforms[0]) return null;
      } else if (asset.scope !== "portable" || asset.platforms !== undefined) return null;
      artifacts.push({
        name: asset.name, role: asset.role, mode: asset.mode, mediaType, size, sha256,
        platform: asset.platforms?.[0], url: urls[0], abi: asset.abi, requires: asset.requires,
        updater: asset.updater, signature: asset.signature, sha512: asset.sha512, build: asset.build,
      });
    }
    return verifyRelease({ product, releaseId, version: manifest.version, artifacts, proof: manifest.proof }, matches[0].publicKey) ? artifacts : null;
  } catch {
    return null;
  }
}

export function verifyManifest(manifest, trust) {
  return verifiedArtifacts(manifest, trust) !== null;
}
