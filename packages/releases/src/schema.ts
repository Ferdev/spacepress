import { f, files, table } from "spacepress";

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
    product: f.text().max(64),
    releaseId: f.text().max(64),
    version: f.text().max(128),
    publishedAt: f.timestamp().defaultNow(),
    artifacts: f.text({ multiline: true }),
    proof: f.text({ multiline: true }).default(""),
    withdrawn: f.boolean().default(false),
  }, internal);
}

export function createReleaseChannels() {
  return table({
    channelKey: f.text().max(129).unique(),
    releaseKey: f.text().max(129),
    percent: f.integer().min(0).max(100).default(100),
    fallbackIds: f.text().default("[]"),
    minimumVersion: f.text().max(128).default(""),
  }, internal);
}

export function createReleasePublishers() {
  return table({
    publisherKey: f.text().max(129).unique(),
    fingerprint: f.text().max(129).unique(),
    product: f.text().max(64),
    keyId: f.text().max(64),
    publicKey: f.text({ multiline: true }),
    status: f.select(["active", "retired", "revoked"]),
  }, internal);
}
