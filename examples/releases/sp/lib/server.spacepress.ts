import { createHash } from "node:crypto";
import { db, HttpError } from "spacepress/server";
import { home_url } from "spacepress/server/wp";
import type { RouteRequest } from "spacepress";
import { downloadUrl, isSlug, validCapability, publicArtifact } from "./domain.spacepress";

import { nativeFeed } from "./feeds.spacepress";
import { compareVersions, inRollout, selectArtifact, validVersion, type Target } from "./policy.spacepress";
import { available, type Release } from "./manage.spacepress";

function root(product: string) {
  return home_url("/releases/" + product);
}

async function candidate(row: Release | null, product: string, target: Target | null, minimumVersion: string) {
  if (!row) return null;
  if (row.product !== product || !await available(row)) return null;
  if (!target) return { row, asset: null, minimumVersion };
  if (!row.proof || !validVersion(row.version)) return null;
  const asset = selectArtifact(row.artifacts, target);
  if (!asset) return null;
  return { row, asset, minimumVersion };
}

async function selected(product: string, channel: string, cohort: string, target: Target | null) {
  const pointer = await db.system.releaseChannels.get({ channelKey: product + "/" + channel });
  if (!pointer) return null;
  const keys = pointer.fallbackIds.map((id) => product + "/" + id);
  if (inRollout(product, channel, cohort, pointer.percent)) keys.unshift(pointer.releaseKey);
  for (const releaseKey of keys) {
    const row = await db.system.releases.get({ releaseKey });
    const match = await candidate(row, product, target, pointer.minimumVersion);
    if (match) return match;
  }
  return null;
}

function installation(request: RouteRequest) {
  const value = request.headers["x-release-cohort"] ?? "";
  if (value && !/^[a-zA-Z0-9_-]{1,128}$/.test(value)) {
    throw new HttpError(400, "invalid_cohort", "Use an opaque installation token.");
  }
  return value;
}

function formatFor(filename: string, os: string, architecture: string) {
  if (filename === "tauri.json") return "tauri";
  if (filename === "appcast.xml" && os === "darwin") return "sparkle";
  if (filename === "latest.yml" && os === "windows") return "electron";
  if (filename === "latest-mac.yml" && os === "darwin") return "electron";
  if (os === "linux" && filename === (architecture === "x64" ? "latest-linux.yml" : "latest-linux-" + architecture + ".yml")) return "electron";
  throw new HttpError(404, "not_found", "Unknown update feed.");
}

function pointerFor(row: Release) {
  const url = root(row.product) + "/versions/" + row.releaseId + "/release.json";
  const digest = "sha256:" + createHash("sha256").update(JSON.stringify(manifest(row))).digest("hex");
  return { releaseId: row.releaseId, version: row.version, publishedAt: row.publishedAt, url, digest };
}

async function resolveUpdate(product: string, parts: string[], request: RouteRequest) {
  const channel = parts[1] ?? "";
  const generic = parts.length === 3 && parts[2] === "resolve.json";
  if (!isSlug(channel) || (!generic && parts.length !== 5)) {
    throw new HttpError(404, "not_found", "Unknown update feed.");
  }
  const os = generic ? request.query.get("os") ?? "" : parts[2] ?? "";
  const architecture = generic ? request.query.get("architecture") ?? "" : parts[3] ?? "";
  const role = request.query.get("role") ?? "";
  const abi = request.query.get("abi") ?? "";
  const variant = request.query.get("variant") ?? "";
  const libc = request.query.get("libc") ?? "";
  const current = request.query.get("current") ?? "";
  const capabilities = request.query.getAll("capability");
  if (((!generic || os || architecture) && (!isSlug(os) || !isSlug(architecture))) ||
      (role && !isSlug(role)) || (abi && !validCapability(abi)) ||
      (variant && !isSlug(variant)) || (libc && !isSlug(libc)) ||
      (current && !validVersion(current)) || capabilities.length > 32 ||
      !capabilities.every((value) => validCapability(value))) {
    throw new HttpError(400, "invalid_target", "Check the platform, ABI, capabilities and current version.");
  }
  const format = generic ? "" : formatFor(parts[4] ?? "", os, architecture);
  const target: Target = {
    os, architecture, role, capabilities, variant, libc,
    abi: abi || undefined, updater: format || undefined,
  };
  const result = await selected(product, channel, installation(request), target);
  if (!result) {
    if (format === "tauri") return { status: 204 };
    throw new HttpError(404, "no_compatible_release", "No compatible release is available.");
  }
  const { row, asset, minimumVersion } = result;
  if (!asset) throw new HttpError(404, "no_compatible_release", "No compatible release is available.");
  const base = root(product) + "/versions/" + row.releaseId;
  if (current && validVersion(row.version) && compareVersions(current, row.version) >= 0) {
    return { status: 204 };
  }
  if (format) return nativeFeed(format, row.version, row.publishedAt, asset, downloadUrl(base, asset));
  return Response.json({
    product, channel, ...pointerFor(row), artifact: publicArtifact(base, asset),
    minimumVersion: minimumVersion || null,
    required: current && minimumVersion ? compareVersions(current, minimumVersion) < 0 : false,
  });
}

// A public page has no installation cohort. Use the same fallback policy as the channel endpoint.
export async function channelRelease(product: string, channel: string) {
  if (!isSlug(product) || !isSlug(channel)) return null;
  const result = await selected(product, channel, "", null);
  if (!result) return null;
  const row = result.row;
  const base = root(product) + "/versions/" + row.releaseId;
  return {
    version: row.version,
    manifest: base + "/release.json",
    checksums: base + "/SHA256SUMS",
    feed: root(product) + "/feed.json",
    assets: row.artifacts.map((asset) => ({
      name: asset.name, sha256: asset.sha256, size: asset.size, url: downloadUrl(base, asset),
      platform: asset.platform ? asset.platform.os + " " + asset.platform.architecture : "All platforms",
    })),
  };
}

export async function channelDownloads(product: string, channel: string) {
  const release = await channelRelease(product, channel);
  return release ? release.assets : [];
}

function manifest(row: Release) {
  const { product, releaseId, version, publishedAt } = row;
  const base = root(product) + "/versions/" + releaseId;
  return { format: "releases.v1", product, releaseId, version, publishedAt, proof: row.proof ?? undefined,
    artifacts: row.artifacts.map((asset) => publicArtifact(base, asset)) };
}

async function history(product: string, feed: boolean, before: number) {
  const prefix = root(product);
  const rows = await db.system.releases.list({
    where: { product, withdrawn: false, id: { lt: before } }, orderBy: { id: "desc" }, limit: 26,
  });
  const page: Release[] = [];
  for (const row of rows.slice(0, 25)) {
    if (await available(row)) page.push(row);
  }
  const more = rows.length > 25;
  const cursor = rows[24]?.id ?? 0;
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
  if (parts[0] === "updates") return await resolveUpdate(product, parts, request);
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
    const result = await selected(product, channel, installation(request), null);
    if (!result) throw new HttpError(404, "not_found", "Channel not found.");
    const pointer = pointerFor(result.row);
    return { headers: { "Content-Type": "application/json",
      Link: '<' + prefix + '/index.json>; rel="version-history", <' + pointer.url + '>; rel="latest-version"' },
      body: JSON.stringify({ product, channel, ...pointer, minimumVersion: result.minimumVersion || null }) };
  }
  if (parts[0] !== "versions" || parts.length < 3 || !isSlug(parts[1] ?? "")) {
    throw new HttpError(404, "not_found", "Release not found.");
  }
  const row = await db.system.releases.get({ releaseKey: product + "/" + parts[1] });
  if (!row) throw new HttpError(404, "not_found", "Release not found.");
  if (!await available(row)) throw new HttpError(410, "unavailable_release", "Release is unavailable.");
  if (parts.length === 3 && parts[2] === "release.json") {
    return { headers: { "Content-Type": "application/json" }, body: JSON.stringify(manifest(row)) };
  }
  if (parts.length === 3 && parts[2] === "SHA256SUMS") {
    return { headers: { "Content-Type": "text/plain; charset=utf-8" },
      body: row.artifacts.map((asset) => asset.sha256 + "  " + asset.name + "\n").join("") };
  }
  if (parts.length === 5 && parts[2] === "downloads") {
    for (const asset of row.artifacts) {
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
