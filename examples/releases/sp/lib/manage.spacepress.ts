import { createHash } from "node:crypto";
import { mutation, type InferFields, type KindRow } from "spacepress";
import { db, HttpError } from "spacepress/server";
import { isSlug, validArtifact } from "./domain.spacepress";
import { promotion, publication, publisher, releaseIdentity } from "./schema.spacepress";
import { compareVersions, validVersion } from "./policy.spacepress";
import { validNative } from "./feeds.spacepress";
import { validPublicKey, verifyRelease } from "./trust.spacepress";

export type Release = KindRow<"releases">;

// A product stays enrolled even after its last key is revoked. Retirement only
// stops new publications. Existing releases must still pass verification.
async function trusted(input: InferFields<typeof publication>, publishing: boolean) {
  const product = input.product;
  const proof = input.proof;
  if (!proof) return !publishing || !(await db.system.releasePublishers.get({ product }));
  if (!isSlug(proof.keyId)) return false;
  const key = await db.system.releasePublishers.get({ publisherKey: product + "/" + proof.keyId });
  if (!key || key.status === "revoked" || (publishing && key.status !== "active")) return false;
  return verifyRelease(input, key.publicKey);
}

export async function available(row: Release) {
  return !row.withdrawn && await trusted({
    product: row.product, releaseId: row.releaseId, version: row.version,
    artifacts: row.artifacts, proof: row.proof ?? undefined,
  }, false);
}

export function createSetReleasePublisher() {
  return mutation({ input: publisher, access: "admin", idempotent: true }, async (_ctx, input) => {
    const { product, keyId, status } = input;
    if (!isSlug(product) || !isSlug(keyId)) {
      throw new HttpError(422, "invalid_publisher", "Check the product and publisher key ID.");
    }
    const publisherKey = product + "/" + keyId;
    const existing = await db.system.releasePublishers.get({ publisherKey });
    if (existing) {
      if ((input.publicKey !== undefined && input.publicKey !== existing.publicKey) ||
          (existing.status === "revoked" && status !== "revoked") ||
          (existing.status === "retired" && status === "active")) {
        throw new HttpError(409, "publisher_locked", "Register a new active key with a new ID.");
      }
      if (existing.status !== status) await db.system.releasePublishers.update(existing.id, { status });
    } else {
      const publicKey = input.publicKey ?? "";
      if (status !== "active" || !validPublicKey(publicKey)) {
        throw new HttpError(422, "invalid_publisher", "Register an active Ed25519 public key in SPKI PEM format.");
      }
      // SPKI PEM has a single base64 line. Ignore CRLF and trailing newline differences.
      const fingerprint = product + "/" + createHash("sha256").update(publicKey.replaceAll("\r", "").trim()).digest("hex");
      if (await db.system.releasePublishers.get({ fingerprint })) {
        throw new HttpError(409, "publisher_locked", "This public key already has an ID for this product.");
      }
      await db.system.releasePublishers.create({ product, publisherKey, fingerprint, keyId, publicKey, status });
    }
    return { product, keyId, status };
  });
}

export function createPublishRelease() {
  return mutation({ input: publication, access: "admin", idempotent: true }, async (ctx, input) => {
    const { product, releaseId, version, artifacts } = input;
    if (!isSlug(product) || !isSlug(releaseId) || !version.trim() ||
        artifacts.length < 1 || artifacts.length > 100) {
      throw new HttpError(422, "invalid_release", "Check the product, release ID, version and artifact count.");
    }
    const releaseKey = product + "/" + releaseId;
    const names: string[] = [];
    for (const asset of artifacts) {
      if (!validArtifact(asset) || !validNative(asset) || names.includes(asset.name)) {
        throw new HttpError(422, "invalid_artifact", "Check artifact metadata and unique filenames.", "/artifacts");
      }
      if (asset.updater && (!asset.platform || !validVersion(version) || !input.proof)) {
        throw new HttpError(422, "invalid_update", "Native updates need a signed release, a platform and a semantic version.");
      }
      names.push(asset.name);
      if (asset.mode === "file") {
        const file = await ctx.files.releaseFiles.get(asset.fileId ?? 0);
        if (!file || file.size !== asset.size || file.sha256 !== asset.sha256) {
          throw new HttpError(422, "file_mismatch", "The uploaded file does not match the release.", "/artifacts");
        }
      }
    }
    if (!await trusted(input, true)) {
      throw new HttpError(422, "untrusted_release", "Sign the release with an active publisher key.", "/proof");
    }
    if (await db.system.releases.get({ releaseKey })) {
      throw new HttpError(409, "release_exists", "This release ID is already published.");
    }
    await db.system.releases.create({ product, releaseId, releaseKey, version, artifacts, proof: input.proof ?? null });
    return { product, releaseId, version };
  });
}

// Only explicitly promoted builds can be offered. Never search unrelated
// channels or silently select the latest publication when a match fails.
export function createPromoteRelease() {
  return mutation({ input: promotion, access: "admin", idempotent: true }, async (_ctx, input) => {
    const { product, channel, releaseId, percent, minimumVersion, fallbackReleaseIds: fallbacks } = input;
    if (!isSlug(product) || !isSlug(channel) || !isSlug(releaseId) ||
        fallbacks.length > 8 || (percent < 100 && !fallbacks.length) ||
        (minimumVersion && !validVersion(minimumVersion))) {
      throw new HttpError(422, "invalid_channel", "Check the channel, rollout percentage, fallback releases and minimum version.");
    }
    const ids = [releaseId, ...fallbacks];
    const seen: string[] = [];
    for (const id of ids) {
      if (!isSlug(id) || seen.includes(id)) {
        throw new HttpError(422, "invalid_channel", "Each selected release ID must be unique.");
      }
      seen.push(id);
      const row = await db.system.releases.get({ releaseKey: product + "/" + id });
      if (!row) throw new HttpError(404, "not_found", "Release not found.");
      if (!await available(row)) throw new HttpError(410, "unavailable_release", "Release is unavailable.");
      if ((channel === "stable" && /^[0-9]+\.[0-9]+\.[0-9]+-/.test(row.version)) ||
          (minimumVersion && (!validVersion(row.version) || compareVersions(row.version, minimumVersion) < 0))) {
        throw new HttpError(422, "unsupported_version", "Choose a version allowed by this channel.");
      }
    }
    const channelKey = product + "/" + channel;
    const values = { releaseKey: product + "/" + releaseId, percent, minimumVersion, fallbackIds: fallbacks };
    const existing = await db.system.releaseChannels.get({ channelKey });
    if (existing) await db.system.releaseChannels.update(existing.id, values);
    else await db.system.releaseChannels.create({ channelKey, ...values });
    return { product, channel, releaseId, percent, minimumVersion, fallbackReleaseIds: fallbacks };
  });
}

export function createWithdrawRelease() {
  return mutation({ input: releaseIdentity, access: "admin", idempotent: true }, async (_ctx, input) => {
    const { product, releaseId } = input;
    if (!isSlug(product) || !isSlug(releaseId)) throw new HttpError(422, "invalid_release", "Invalid product or release ID.");
    const row = await db.system.releases.get({ releaseKey: product + "/" + releaseId });
    if (!row) throw new HttpError(404, "not_found", "Release not found.");
    if (!row.withdrawn) await db.system.releases.update(row.id, { withdrawn: true });
    return { product, releaseId, withdrawn: true };
  });
}
