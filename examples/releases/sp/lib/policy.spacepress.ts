import { validVersion as valid, compareVersions as compare, inRollout as includes, selectArtifact as select } from "./policy.js";
import type { ReleaseArtifact } from "./domain.spacepress.js";

export type Target = {
  os?: string;
  architecture?: string;
  libc?: string;
  variant?: string;
  role?: string;
  abi?: string;
  capabilities?: string[];
  updater?: string;
};

export function validVersion(version: string): boolean {
  return valid(version) === true;
}

export function compareVersions(left: string, right: string): number {
  return compare(left, right) as number;
}

export function inRollout(product: string, channel: string, installation: string, percent: number): boolean {
  return includes(product, channel, installation, percent) === true;
}

export function selectArtifact(assets: ReleaseArtifact[], target: Target): ReleaseArtifact | null {
  // Return the original typed artifact when JavaScript selects it by identity.
  const found = select(assets, target);
  return assets.find((asset) => asset === found) ?? null;
}
