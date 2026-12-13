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
  }, internal);
}

export function createReleaseChannels() {
  return table({
    channelKey: f.text().max(129).unique(),
    releaseKey: f.text().max(129),
  }, internal);
}
