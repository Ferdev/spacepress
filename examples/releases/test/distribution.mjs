// Mirrors packages/cli/scripts/prepare-binary-release.mjs, including separate hashes for
// the compressed archive, executable and embedded compiler payload.
export function distribution() {
  const files = {};
  for (const target of ["windows-x64", "darwin-x64", "darwin-arm64", "linux-arm64", "linux-x64"]) {
    const [platform, arch] = target.split("-");
    const name = `spacefast-${target}.tar.gz`;
    files[target] = {
      platform, arch, name, compression: "tar.gz",
      entrypoint: platform === "windows" ? "spacefast.exe" : "spacefast",
      entrypointSha256: "e".repeat(64), payloadId: "c".repeat(64),
      sha256: "a".repeat(64), size: 123456,
      url: `https://github.com/spacefast/cli/releases/download/v1.2.3/${name}`,
    };
  }
  return { format: "spacefast.cli.distribution.v1", version: "1.2.3", releasedAt: "2026-01-02T03:04:05.000Z", files };
}
