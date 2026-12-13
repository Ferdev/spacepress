// Convert a local Spacefast CLI distribution-v1.json to an unsigned publishRelease input.
// The manifest supplies digests. Only the proxy or a verifying installer checks the bytes.
import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";

// Keep the public release matrix in the same order as Spacefast's release-targets.json.
// Artifact order is part of the signed publication even when JSON map order changes.
const targets = ["darwin-arm64", "darwin-x64", "linux-arm64", "linux-x64", "windows-x64"];
const origin = "https://github.com/spacefast/cli/releases/download";

export function publication(manifest, mode = "link") {
  if (mode !== "link" && mode !== "proxy") throw new Error("Choose --mode link or --mode proxy.");
  if (manifest?.format !== "spacefast.cli.distribution.v1") throw new Error("Expected a Spacefast CLI distribution-v1.json.");
  const { version, files } = manifest;
  if (typeof version !== "string" || version.length > 63 || !/^(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2}$/.test(version)) {
    throw new Error("Expected a released Spacefast CLI version such as 1.2.3.");
  }
  if (!files || typeof files !== "object" || Object.keys(files).length !== targets.length ||
      !targets.every((target) => Object.hasOwn(files, target))) {
    throw new Error("Expected the complete Spacefast CLI release target matrix.");
  }

  const artifacts = targets.map((target) => {
    const file = files[target];
    const [os, arch] = target.split("-");
    const name = `spacefast-${target}.tar.gz`;
    const entrypoint = os === "windows" ? "spacefast.exe" : "spacefast";
    if (file?.platform !== os || file.arch !== arch || file.name !== name ||
        file.compression !== "tar.gz" || file.entrypoint !== entrypoint) {
      throw new Error(`Invalid archive metadata for ${target}.`);
    }
    const url = `${origin}/v${version}/${name}`;
    if (file.url !== url) throw new Error(`Expected the versioned GitHub release URL for ${target}.`);
    for (const key of ["sha256", "entrypointSha256", "payloadId"]) {
      if (typeof file[key] !== "string" || !/^[a-f0-9]{64}$/.test(file[key])) {
        throw new Error(`Invalid ${key} for ${target}.`);
      }
    }
    if (!Number.isSafeInteger(file.size) || file.size <= 0) throw new Error(`Invalid archive size for ${target}.`);
    if (mode === "proxy" && file.size > 256 * 1024 * 1024) {
      throw new Error(`The ${target} archive exceeds the 256 MiB proxy limit. Use --mode link.`);
    }
    return {
      name, role: "cli", mediaType: "application/gzip",
      platform: { os, architecture: arch === "x64" ? "amd64" : arch },
      mode, url, size: file.size, sha256: file.sha256,
    };
  });

  return { product: "spacefast-cli", releaseId: "v" + version.replaceAll(".", "-"), version, artifacts };
}

if (import.meta.main) {
  try {
    const { values, positionals } = parseArgs({ options: { mode: { type: "string" } }, allowPositionals: true });
    if (positionals.length !== 1) throw new Error("Usage: node spacefast-cli.mjs <distribution-v1.json|-> [--mode link|proxy]");
    const source = readFileSync(positionals[0] === "-" ? 0 : positionals[0], "utf8");
    const result = publication(JSON.parse(source), values.mode);
    process.stdout.write(JSON.stringify(result, null, 2) + "\n");
  } catch (error) {
    console.error(error instanceof SyntaxError ? "Invalid distribution JSON." : error.message);
    process.exitCode = 1;
  }
}
