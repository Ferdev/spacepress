# Selecting a compatible release artifact

Use `@spacepress/releases/policy` to apply the same selection rules on a build worker and a SpacePress site. Node 22 loads plain JavaScript with no TypeScript loader. The SpacePress compiler uses a typed adapter around that same module. Given the artifacts of one release, `selectArtifact(artifacts, target)` returns one compatible artifact or `null`. The caller decides which releases to try and in which order.

```ts
import { selectArtifact } from "@spacepress/releases/policy";

const compiler = selectArtifact(artifacts, {
  role: "compiler",
  os: "linux",
  architecture: "amd64",
  libc: "musl",
  abi: "compiler:2",
  capabilities: ["spacepress.host:2", "stream:v1"],
});
```

## Compatibility

Use the same names at publication and resolution. Examples include `linux` with `amd64`, `darwin` with `arm64`, and `windows` with `amd64`. Matching is exact and case sensitive. Translate any native aliases such as `x86_64` to your chosen vocabulary before calling the helper.

| Field | Rule |
| --- | --- |
| `role` | If supplied, only artifacts with this role qualify. Set it for releases that combine multiple tools. |
| `updater` | If supplied, the format must match. When neither role nor updater is supplied, native updater artifacts are excluded. Supplying only a role allows any format for that role. |
| `abi` | Must match exactly. If either side names an ABI, the other side must name the same ABI. |
| `capabilities` | Every entry in the artifact's `requires` list must appear in this array. Missing capabilities mean an empty set. |
| `os`, `architecture` | A platform artifact requires both values to match. An artifact without a platform is portable. |
| `libc`, `variant` | If the artifact specifies either field, the client must supply the matching value. |

Among compatible artifacts, platform-specific builds outrank portable builds. Each additional platform constraint (`libc` or `variant`) increases specificity. For equal specificity, more required capabilities win, followed by earlier position in the published artifact list. In the example above, a matching Linux musl build wins over a general Linux build. A build requiring an unavailable capability drops out before ranking.

## Version ordering

`validVersion(value)` accepts [SemVer 2.0.0](https://semver.org/spec/v2.0.0.html) strings up to the release version limit of 128 characters. Use `1.2.3` or `1.2.3-rc.2`. A leading `v`, incomplete versions and padded numeric identifiers such as `rc.02` are invalid.

`compareVersions(left, right)` returns -1, 0 or 1 for lower, equal or higher precedence. It throws for invalid versions. A prerelease precedes its final release, and build metadata does not change precedence. For example, `1.2.3-rc.2` precedes `1.2.3-rc.10`, and `1.2.3+build.4` has the same precedence as `1.2.3+build.5`. Pin an exact release ID for reproducible builds.

## Rollout cohorts

`inRollout(product, channel, installation, percent)` uses a stable, opaque installation identifier. Generate it once per installation. Avoid account identifiers or secrets. Use rollout cohorts for scheduling only. Anyone can choose a different identifier.

For a partial rollout, hash the UTF-8 bytes of `product/channel/installation` with SHA-256. Read the first four bytes as an unsigned big-endian integer `n`. The client qualifies when `100 × n < percent × 2³²`. A missing installation identifier never qualifies for a partial rollout. At 0% nobody qualifies, and at 100% everybody qualifies.

For example, `sample/stable/local` produces the prefix `223b728f`. Its position is `100 × 0x223b728f / 2³²`, approximately 13.372%. It qualifies at 14%. Increasing the percentage keeps existing participants in the cohort. Changing the release within a product and channel also preserves the cohort.
