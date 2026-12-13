import type { KeyObject } from "node:crypto";
import type { PublishRelease, ReleaseArtifact } from "./domain.spacepress.js";

export declare function validPublicKey(publicKey: string): boolean;
export declare function signRelease(input: PublishRelease, keyId: string, privateKey: string | Buffer | KeyObject): PublishRelease & { proof: { keyId: string; signature: string } };
export declare function verifyRelease(input: PublishRelease, publicKey: string): boolean;

export type ManifestTrust = {
  product: string;
  releaseId: string;
  baseUrl: string;
  keys: ReadonlyArray<{
    product: string;
    keyId: string;
    publicKey: string;
    status: "active" | "retired" | "revoked";
  }>;
};

export declare function verifiedArtifacts(manifest: unknown, trust: ManifestTrust): (ReleaseArtifact & { url: string })[] | null;
export declare function verifyManifest(manifest: unknown, trust: ManifestTrust): boolean;
