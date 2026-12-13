import { createHash } from "node:crypto";
import { db, HttpError } from "spacepress/server";
import { home_url } from "spacepress/server/wp";
import { mutation, type MutationCtx, type RouteRequest } from "spacepress";
import { downloadUrl, isSlug, publicArtifact, validArtifact, type PublishRelease, type PromoteRelease, type ReleaseArtifact } from "./domain.spacepress";

async function publish(ctx: MutationCtx, input: PublishRelease) {
  const { product, releaseId, version, artifacts } = input;
  if (!isSlug(product) || !isSlug(releaseId) || !version.trim() || version.length > 128 ||
      artifacts.length < 1 || artifacts.length > 100) {
    throw new HttpError(422, "invalid_release", "Check the product, release ID, version and artifact count.");
  }
  const releaseKey = product + "/" + releaseId;
  const names: string[] = [];
  for (const asset of artifacts) {
    if (!validArtifact(asset) || names.includes(asset.name)) {
      throw new HttpError(422, "invalid_artifact", "Check artifact metadata and unique filenames.", "/artifacts");
    }
    names.push(asset.name);
    if (asset.mode === "file") {
      const file = await ctx.files.releaseFiles.get(asset.fileId ?? 0);
      if (!file || file.size !== asset.size || file.sha256 !== asset.sha256) {
        throw new HttpError(422, "file_mismatch", "The uploaded file does not match the release.", "/artifacts");
      }
    }
  }
  if (await db.system.releases.get({ releaseKey })) {
    throw new HttpError(409, "release_exists", "This release ID is already published.");
  }
  await db.system.releases.create({ product, releaseId, releaseKey, version, artifacts: JSON.stringify(artifacts) });
  return { product, releaseId, version };
}

async function promote(input: PromoteRelease) {
  const { product, channel, releaseId } = input;
  if (!isSlug(product) || !isSlug(channel) || !isSlug(releaseId)) {
    throw new HttpError(422, "invalid_channel", "Check the product, channel and release ID.");
  }
  const releaseKey = product + "/" + releaseId;
  const channelKey = product + "/" + channel;
  if (!await db.system.releases.get({ releaseKey })) {
    throw new HttpError(404, "not_found", "Release not found.");
  }
  const existing = await db.system.releaseChannels.get({ channelKey });
  if (existing) await db.system.releaseChannels.update(existing.id, { releaseKey });
  else await db.system.releaseChannels.create({ channelKey, releaseKey });
  return { product, channel, releaseId };
}

function root(product: string) {
  return home_url("/releases/" + product);
}

async function selected(product: string, channel: string) {
  const pointer = await db.system.releaseChannels.get({ channelKey: product + "/" + channel });
  if (!pointer) return null;
  return await db.system.releases.get({ releaseKey: pointer.releaseKey });
}

export async function channelDownloads(product: string, channel: string) {
  if (!isSlug(product) || !isSlug(channel)) return [];
  const row = await selected(product, channel);
  if (!row) return [];
  const base = root(product) + "/versions/" + row.releaseId;
  const assets = JSON.parse(row.artifacts) as ReleaseArtifact[];
  return assets.map((asset) => ({
    name: asset.name, sha256: asset.sha256, size: asset.size, url: downloadUrl(base, asset),
    platform: asset.platform ? asset.platform.os + " " + asset.platform.architecture : "All platforms",
  }));
}

type Release = { product: string; releaseId: string; version: string; publishedAt: string; artifacts: string };

function manifest(row: Release) {
  const { product, releaseId, version, publishedAt } = row;
  const base = root(product) + "/versions/" + releaseId;
  const assets = JSON.parse(row.artifacts) as ReleaseArtifact[];
  return { format: "releases.v1", product, releaseId, version, publishedAt,
    artifacts: assets.map((asset) => publicArtifact(base, asset)) };
}

async function history(product: string, feed: boolean, before: number) {
  const prefix = root(product);
  const rows = await db.system.releases.list({
    where: { product, id: { lt: before } }, orderBy: { id: "desc" }, limit: 26,
  });
  const page = rows.slice(0, 25);
  const more = rows.length > 25;
  const cursor = page[24]?.id ?? 0;
  if (feed) {
    const items = page.map((row) => ({
      id: product + "/" + row.releaseId, title: product + " " + row.version,
      content_text: product + " " + row.version, date_published: row.publishedAt,
      url: prefix + "/versions/" + row.releaseId + "/release.json",
      attachments: manifest(row).artifacts.map((asset) => ({
        url: asset.descriptor.urls[0], mime_type: asset.descriptor.mediaType, size_in_bytes: asset.descriptor.size,
      })),
    }));
    return { headers: { "Content-Type": "application/feed+json" }, body: JSON.stringify({
      version: "https://jsonfeed.org/version/1.1", title: product + " releases", items,
      feed_url: prefix + "/feed.json", next_url: more ? prefix + "/feed.json?before=" + cursor : undefined,
    }) };
  }
  const releases = page.map((row) => ({
    releaseId: row.releaseId, version: row.version, publishedAt: row.publishedAt,
    url: prefix + "/versions/" + row.releaseId + "/release.json",
  }));
  return Response.json({ product, releases, next: more ? prefix + "/index.json?before=" + cursor : null });
}

export async function serveRelease(request: RouteRequest) {
  const product = request.params.product ?? "";
  const path = request.params.path ?? "";
  const parts = path.split("/");
  if (!isSlug(product)) throw new HttpError(404, "not_found", "Product not found.");
  const prefix = root(product);
  if (path === "index.json" || path === "feed.json") {
    const before = Number(request.query.get("before") ?? "9007199254740991");
    if (!Number.isInteger(before) || before < 1 || before > 9007199254740991) {
      throw new HttpError(400, "invalid_cursor", "Use a positive release cursor.");
    }
    return await history(product, path === "feed.json", before);
  }
  if (parts[0] === "channels" && parts.length === 2 && parts[1].endsWith(".json")) {
    const channel = parts[1].slice(0, -5);
    if (!isSlug(channel)) throw new HttpError(404, "not_found", "Channel not found.");
    const row = await selected(product, channel);
    if (!row) throw new HttpError(404, "not_found", "Channel not found.");
    const url = prefix + "/versions/" + row.releaseId + "/release.json";
    const digest = "sha256:" + createHash("sha256").update(JSON.stringify(manifest(row))).digest("hex");
    return { headers: { "Content-Type": "application/json",
      Link: '<' + prefix + '/index.json>; rel="version-history", <' + url + '>; rel="latest-version"' },
      body: JSON.stringify({ product, channel, releaseId: row.releaseId, version: row.version,
        publishedAt: row.publishedAt, url, digest }) };
  }
  if (parts[0] !== "versions" || parts.length < 3 || !isSlug(parts[1] ?? "")) {
    throw new HttpError(404, "not_found", "Release not found.");
  }
  const row = await db.system.releases.get({ releaseKey: product + "/" + parts[1] });
  if (!row) throw new HttpError(404, "not_found", "Release not found.");
  if (parts.length === 3 && parts[2] === "release.json") {
    return { headers: { "Content-Type": "application/json" }, body: JSON.stringify(manifest(row)) };
  }
  const assets = JSON.parse(row.artifacts) as ReleaseArtifact[];
  if (parts.length === 3 && parts[2] === "SHA256SUMS") {
    return { headers: { "Content-Type": "text/plain; charset=utf-8" },
      body: assets.map((asset) => asset.sha256 + "  " + asset.name + "\n").join("") };
  }
  if (parts.length === 5 && parts[2] === "downloads") {
    for (const asset of assets) {
      if (asset.name === parts[4] && asset.sha256 === parts[3]) {
        const { name, size, sha256 } = asset;
        if (asset.mode === "file") {
          return { download: { filename: name, size, sha256, bucket: "releaseFiles", fileId: asset.fileId ?? 0 } };
        }
        if (asset.mode === "proxy") {
          return { download: { filename: name, size, sha256, url: asset.url ?? "" } };
        }
      }
    }
  }
  throw new HttpError(404, "not_found", "Release resource not found.");
}

export function createPublishRelease() {
  return mutation({ access: "admin", idempotent: true }, async (ctx, input: PublishRelease) => {
    return await publish(ctx, input);
  });
}

export function createPromoteRelease() {
  return mutation({ access: "admin", idempotent: true }, async (_ctx, input: PromoteRelease) => {
    return await promote(input);
  });
}
