import { HttpError } from "spacepress/server";
import type { ReleaseArtifact } from "./domain.spacepress";

// A SHA-512 digest and an Ed25519 signature both encode 64 bytes.
function base64Bytes64(value: string) {
  return /^[A-Za-z0-9+/]{85}[AQgw]==$/.test(value);
}

export function validNative(asset: ReleaseArtifact): boolean {
  const { updater, signature, sha512, build } = asset;
  if (updater === undefined) {
    return signature === undefined && sha512 === undefined && build === undefined;
  }
  if (updater === "electron") {
    return signature === undefined && build === undefined && base64Bytes64(sha512 ?? "");
  }
  if (sha512 !== undefined || !signature) return false;
  if (updater === "sparkle") {
    const number = build ?? "";
    return base64Bytes64(signature) && number.length <= 64 && /^[0-9]+(?:\.[0-9]+){0,2}$/.test(number);
  }
  // Tauri wraps a Minisign document in standard base64. Verification uses the app's public key.
  return updater === "tauri" && build === undefined && signature.length >= 256 && signature.length <= 4096 &&
    signature.length % 4 === 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(signature);
}

function xml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&apos;");
}

export function nativeFeed(format: string, version: string, publishedAt: string, asset: ReleaseArtifact, url: string) {
  if (asset.updater !== format || !validNative(asset) || !version || !url || !publishedAt) {
    throw new HttpError(404, "not_found", "No compatible update is available.");
  }
  if (format === "tauri") {
    return { headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ version, pub_date: publishedAt, url, signature: asset.signature }) };
  }
  if (format === "sparkle") {
    const title = xml(version);
    const target = xml(url);
    const instant = new Date(publishedAt);
    const date = instant.toUTCString().replace("GMT", "+0000");
    const body = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<rss version="2.0" xmlns:sparkle="http://www.andymatuschak.org/xml-namespaces/sparkle">',
      "<channel><title>Software updates</title><link>" + target + "</link><description>Latest release</description>",
      "<item><title>Version " + title + "</title>",
      "<sparkle:version>" + asset.build + "</sparkle:version>",
      "<sparkle:shortVersionString>" + title + "</sparkle:shortVersionString>",
      "<pubDate>" + date + "</pubDate>",
      '<enclosure url="' + target + '" sparkle:edSignature="' + asset.signature + '" length="' + asset.size + '" type="application/octet-stream"/>',
      "</item></channel></rss>",
    ].join("\n");
    return { headers: { "Content-Type": "application/rss+xml; charset=utf-8" }, body };
  }
  // JSON string literals are valid quoted YAML scalars, including URLs containing query strings.
  const path = JSON.stringify(url);
  const digest = JSON.stringify(asset.sha512);
  const body = [
    "version: " + JSON.stringify(version),
    "files:",
    "  - url: " + path,
    "    sha512: " + digest,
    "    size: " + asset.size,
    "path: " + path,
    "sha512: " + digest,
    "releaseDate: " + JSON.stringify(publishedAt),
    "",
  ].join("\n");
  return { headers: { "Content-Type": "application/yaml" }, body };
}
