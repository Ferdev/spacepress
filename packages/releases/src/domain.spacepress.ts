export type Platform = { os: string; architecture: string; libc?: string; variant?: string };

export type ReleaseArtifact = {
  name: string;
  role: string;
  mediaType: string;
  platform?: Platform;
  abi?: string;
  requires?: string[];
  updater?: "tauri" | "sparkle" | "electron";
  signature?: string;
  build?: string;
  sha512?: string;
  size: number;
  sha256: string;
  mode: "file" | "link" | "proxy";
  fileId?: number;
  url?: string;
};

export type PublishRelease = {
  product: string;
  releaseId: string;
  version: string;
  artifacts: ReleaseArtifact[];
  proof?: { keyId: string; signature: string };
};

export type PromoteRelease = {
  product: string;
  channel: string;
  releaseId: string;
  percent?: number;
  fallbackReleaseIds?: string[];
  minimumVersion?: string;
};

export type Publisher = {
  product: string;
  keyId: string;
  publicKey?: string;
  status: "active" | "retired" | "revoked";
};

export function validCapability(value: string) {
  return /^[a-z0-9][a-z0-9._:-]{0,95}$/.test(value);
}

export function isSlug(value: string) {
  return /^[a-z0-9][a-z0-9_-]{0,63}$/.test(value);
}

// Validate the stored address without contacting it. The runtime checks DNS
// and pins the destination separately for every request and redirect.
function httpsUrl(url: string) {
  if (url.length > 2048 || !/^https:\/\/[a-zA-Z0-9.-]+(:[0-9]{1,5})?(\/[^\s\\#]*)?$/.test(url)) return false;
  const authority = (url.slice(8).split("/")[0] ?? "").split(":");
  const host = authority[0] ?? "";
  const port = Number(authority[1] ?? "443");
  if (host.length > 253 || port < 1 || port > 65535) return false;
  for (const label of host.split(".")) {
    if (!/^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/.test(label)) return false;
  }
  return true;
}

export function validArtifact(asset: ReleaseArtifact) {
  if (!/^[A-Za-z0-9][A-Za-z0-9._+-]{0,199}$/.test(asset.name) ||
      !isSlug(asset.role) || !/^[a-z0-9.+-]+\/[A-Za-z0-9.+_-]+$/.test(asset.mediaType) ||
      asset.mediaType.length > 128 || !/^[0-9a-f]{64}$/.test(asset.sha256) ||
      !Number.isInteger(asset.size) || asset.size > 9007199254740991 || asset.size < 0) return false;
  if (asset.abi !== undefined && !validCapability(asset.abi)) return false;
  const requirements = asset.requires ?? [];
  if (requirements.length > 32) return false;
  const seen: string[] = [];
  for (const requirement of requirements) {
    if (!validCapability(requirement) || seen.includes(requirement)) return false;
    seen.push(requirement);
  }
  const platform = asset.platform;
  if (platform && (!isSlug(platform.os) || !isSlug(platform.architecture) ||
      (platform.libc !== undefined && !isSlug(platform.libc)) ||
      (platform.variant !== undefined && !isSlug(platform.variant)))) return false;
  if (asset.mode !== "link" && asset.size > 268435456) return false;
  if (asset.mode === "file") {
    return asset.url === undefined && Number.isInteger(asset.fileId) && (asset.fileId ?? 0) <= 9007199254740991 && (asset.fileId ?? 0) > 0;
  }
  return (asset.mode === "link" || asset.mode === "proxy") && asset.fileId === undefined && httpsUrl(asset.url ?? "");
}

export function downloadUrl(base: string, asset: ReleaseArtifact) {
  return asset.mode === "link" ? asset.url ?? "" : base + "/downloads/" + asset.sha256 + "/" + asset.name;
}

export function publicArtifact(base: string, asset: ReleaseArtifact) {
  const descriptor = {
    mediaType: asset.mediaType, digest: "sha256:" + asset.sha256, size: asset.size,
    urls: [downloadUrl(base, asset)],
  };
  return {
    name: asset.name, role: asset.role, mode: asset.mode, descriptor,
    scope: asset.platform ? "platform" : "portable",
    platforms: asset.platform ? [asset.platform] : undefined,
    abi: asset.abi, requires: asset.requires, updater: asset.updater,
    signature: asset.signature, build: asset.build, sha512: asset.sha512,
  };
}
