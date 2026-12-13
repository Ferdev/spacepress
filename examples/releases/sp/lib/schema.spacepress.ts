import { f, fields, files, table } from "spacepress";
import { HttpError } from "spacepress/server";
import type { ReleaseArtifact, ReleaseProof } from "./domain.spacepress";

export const releaseIdentity = fields({
  product: f.text().max(64),
  releaseId: f.text().max(64),
});

export const publication = fields({
  ...releaseIdentity,
  version: f.text().max(128),
  artifacts: f.json<ReleaseArtifact[]>(),
  proof: f.json<ReleaseProof>().optional(),
});

export const promotion = fields({
  product: releaseIdentity.product,
  channel: f.text().max(64),
  releaseId: releaseIdentity.releaseId,
  percent: f.integer().min(0).max(100).default(100),
  fallbackReleaseIds: f.json<string[]>().default([]),
  minimumVersion: f.text().max(128).default(""),
});

export const publisher = fields({
  product: releaseIdentity.product,
  keyId: f.text().max(64),
  publicKey: f.text({ multiline: true }).optional(),
  status: f.select(["active", "retired", "revoked"]),
});

const internal = {
  access: { read: "system", create: "system", update: "system", delete: "system" },
  api: { list: false, get: false, create: false, update: false, delete: false },
  agents: false,
} as const;

export function createReleaseFiles() {
  return files({
    accept: ["application/*", "text/plain"],
    maxBytes: 268435456,
    access: { read: "anyone", create: "admin", delete: false },
  });
}

export function createReleases() {
  return table({
    releaseKey: f.text().max(129).unique(),
    ...publication,
    publishedAt: f.timestamp().defaultNow(),
    withdrawn: f.boolean().default(false),
  }, internal);
}

export function createReleaseChannels() {
  return table({
    channelKey: f.text().max(129).unique(),
    releaseKey: f.text().max(129),
    percent: promotion.percent,
    fallbackIds: promotion.fallbackReleaseIds,
    minimumVersion: promotion.minimumVersion,
  }, internal);
}

export function createReleasePublishers() {
  return table({
    publisherKey: f.text().max(129).unique(),
    fingerprint: f.text().max(129).unique(),
    product: publisher.product,
    keyId: publisher.keyId,
    publicKey: f.text({ multiline: true }),
    status: publisher.status,
  }, internal).on({
    // System table updates lock the current row before this hook. An earlier
    // action read may predate a concurrent retirement or revocation.
    beforeUpdate({ existing, patch }) {
      if ((existing.status === "revoked" && patch.status !== "revoked") ||
          (existing.status === "retired" && patch.status === "active")) {
        throw new HttpError(409, "publisher_locked", "Register a new active key with a new ID.");
      }
    },
  });
}
