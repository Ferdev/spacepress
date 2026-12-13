import { createHash } from "node:crypto";

// SemVer 2.0.0 allows leading zeroes only in build or non-numeric identifiers.
function versionParts(version) {
  if (version.length > 128) return null;
  const parts = version.split("+");
  if (parts.length > 2 || (parts.length === 2 && !/^[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*$/.test(parts[1] ?? ""))) return null;
  const value = parts[0] ?? "";
  const dash = value.indexOf("-");
  const core = (dash < 0 ? value : value.slice(0, dash)).split(".");
  if (core.length !== 3) return null;
  for (const id of core) {
    if (!/^(?:0|[1-9][0-9]*)$/.test(id)) return null;
  }
  const pre = dash < 0 ? [] : value.slice(dash + 1).split(".");
  for (const id of pre) {
    if (!/^[0-9A-Za-z-]+$/.test(id) || /^0[0-9]+$/.test(id)) return null;
  }
  return { core, pre };
}

export function validVersion(version) {
  return versionParts(version) !== null;
}

function compareParts(left, right) {
  for (let i = 0; i < left.length; i++) {
    if (i >= right.length) return 1;
    const a = left[i] ?? "";
    const b = right[i] ?? "";
    if (a === b) continue;
    const numeric = /^[0-9]+$/.test(a);
    if (numeric !== /^[0-9]+$/.test(b)) return numeric ? -1 : 1;
    // Decimal strings may exceed Number.MAX_SAFE_INTEGER.
    if (numeric && a.length !== b.length) return a.length < b.length ? -1 : 1;
    return a < b ? -1 : 1;
  }
  return left.length === right.length ? 0 : -1;
}

export function compareVersions(left, right) {
  const a = versionParts(left);
  const b = versionParts(right);
  if (!a || !b) throw new Error("Expected semantic versions.");
  const core = compareParts(a.core, b.core);
  if (core !== 0) return core;
  if (a.pre.length === 0) return b.pre.length === 0 ? 0 : 1;
  if (b.pre.length === 0) return -1;
  return compareParts(a.pre, b.pre);
}

// Keep an installation in the same cohort when the channel expands or changes build.
export function inRollout(product, channel, installation, percent) {
  if (percent === 100) return true;
  if (!installation || !(percent > 0 && percent < 100)) return false;
  const digest = createHash("sha256").update(product + "/" + channel + "/" + installation).digest("hex");
  return Number.parseInt(digest.slice(0, 8), 16) * 100 < percent * 4294967296;
}

export function selectArtifact(assets, target) {
  let selected = null;
  let specificity = -1;
  let capabilityCount = -1;
  const capabilities = target.capabilities ?? [];
  for (const asset of assets) {
    if (target.role && asset.role !== target.role) continue;
    if (target.updater ? asset.updater !== target.updater : !target.role && asset.updater) continue;
    if (asset.abi !== target.abi) continue;
    const platform = asset.platform;
    let score = 0;
    if (platform) {
      if (platform.os !== target.os || platform.architecture !== target.architecture) continue;
      if (platform.libc && platform.libc !== target.libc) continue;
      if (platform.variant && platform.variant !== target.variant) continue;
      score = 1 + (platform.libc ? 1 : 0) + (platform.variant ? 1 : 0);
    }
    const requirements = asset.requires ?? [];
    if (!requirements.every((capability) => capabilities.includes(capability))) continue;
    // Equal specificity preserves publisher order.
    if (score > specificity || (score === specificity && requirements.length > capabilityCount)) {
      selected = asset;
      specificity = score;
      capabilityCount = requirements.length;
    }
  }
  return selected;
}
