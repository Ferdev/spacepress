# @spacepress/releases

Publish software from a SpacePress site. Each product has an immutable release history and named channels such as stable and beta. Use generated actions to publish from CI, rotate signing keys and promote releases in stages. The site can serve downloads, signed updates for custom clients and native feeds for Tauri, Sparkle and Electron. The package adds no admin screens.

## Mount it in an app

Use a compiler that supports typed `*.spacepress.ts` packages and `fields()` action inputs, with a matching runtime for verified downloads. Install this package in the site project. In this repository the [example](../../examples/releases) uses a local file dependency.

Add these exports to `sp/schema.ts`. The server handlers use these exact export names.

```ts
import { createReleaseFiles, createReleases, createReleaseChannels, createReleasePublishers } from "@spacepress/releases";

export const releaseFiles = createReleaseFiles();
export const releases = createReleases();
export const releaseChannels = createReleaseChannels();
export const releasePublishers = createReleasePublishers();
```

Add the publishing actions to `sp/server.ts`. A read-only mirror using an existing database can omit them.

```ts
import { createPublishRelease, createPromoteRelease, createWithdrawRelease, createSetReleasePublisher } from "@spacepress/releases/server";

export const publishRelease = createPublishRelease();
export const promoteRelease = createPromoteRelease();
export const withdrawRelease = createWithdrawRelease();
export const setReleasePublisher = createSetReleasePublisher();
```

Mount the public GET handler at `sp/app/releases/[product]/[...path]/route.ts`.

```ts
import type { RouteRequest } from "spacepress";
import { serveRelease } from "@spacepress/releases/server";

export const access = "anyone";

export async function GET(request: RouteRequest) {
  return await serveRelease(request);
}
```

Run `spacepress build` and commit the generated migration, OpenAPI document and typed client with your site.

## Publish from CI

Authenticate as an administrator using your site's normal SpacePress credentials. Keep credentials on the build worker. Use the generated client’s `client.files.releaseFiles.upload` and `client.actions` methods. The underlying tables are system-only and disable direct CRUD. The generated client can still show the table names.

The equivalent HTTP calls use the site's `/wp-json/spacepress/v1` prefix. For retryable action requests, send an `Idempotency-Key` per operation and reuse it only to retry the same body.

| POST path | Body |
| --- | --- |
| `/files/releaseFiles` | Multipart field `file`. Use the returned `id`, `sha256` and `size` for file mode. |
| `/actions/setReleasePublisher` | `product`, `keyId`, `status` and the SPKI PEM `publicKey` on enrollment |
| `/actions/publishRelease` | `product`, `releaseId`, `version`, `artifacts` and a publisher `proof` for signed releases |
| `/actions/promoteRelease` | `product`, `releaseId`, `channel` and optional `percent`, `fallbackReleaseIds`, `minimumVersion` |
| `/actions/withdrawRelease` | `product` and `releaseId` |

For a first manual download, use an authenticated client and a Blob called `archive`. For automatic updates, [enroll a publisher and sign the publication](signing.md) before calling `publishRelease`.

```ts
const name = "demo-linux-amd64.zip";
const file = await client.files.releaseFiles.upload(archive, { filename: name });
if (!file.sha256) throw new Error("Missing file digest");

const identity = { product: "demo", releaseId: "build-42" };
await client.actions.publishRelease({
  ...identity, version: "1.0.0",
  artifacts: [{
    name, role: "installer", mediaType: "application/zip",
    platform: { os: "linux", architecture: "amd64" },
    mode: "file", fileId: file.id, size: file.size, sha256: file.sha256,
  }],
});
await client.actions.promoteRelease({ ...identity, channel: "stable" });
```

Use a new release ID for every build, even when reusing the display version. Reusing an ID returns `409 release_exists`. Roll back by promoting the earlier release ID. All published releases are public immediately, including those outside a channel.

## Choose delivery per artifact

Every artifact has a unique ASCII filename, role, media type, byte size and lowercase SHA-256. Optional `platform` holds `os`, `architecture` and optional `libc` and `variant`. Omit it for a portable artifact. A release accepts 1–100 artifacts. Product, release ID, channel and role use lowercase letters, digits, underscores and hyphens, beginning with a letter or digit, up to 64 characters.

| Mode | Additional field | Behavior |
| --- | --- | --- |
| `file` | `fileId` | SpacePress checks the upload's digest and size on publication. Uses the site's existing local or S3 uploads backend. The bucket is publicly readable from upload time, so upload public material only. |
| `link` | `url` | The manifest points directly to a public HTTPS origin. Consumers verify bytes. Use this for large downloads or an existing CDN. |
| `proxy` | `url` | The manifest points at this site. On a cache miss the runtime fetches the configured HTTPS object and checks its size and digest before sending it. The origin stays out of the public documents. |

Use durable URLs without credentials. A proxy keeps the upstream URL in the release record. Never put secrets or expiring download grants there. Sign the release to authenticate its publisher. Supply the native updater metadata before signing.

File and proxy mode allow up to 256 MiB (256 × 1024 × 1024 bytes) per object. Hosting upload, disk and request limits still apply. The proxy checks each redirect against the outbound network policy. Remote and S3 downloads use a temporary file until verification completes, then send chunks. Public downloads end in `/downloads/{sha256}/{name}`. Successful anonymous requests opt into A8C edge caching for 365 days (365 × 24 × 60 × 60 seconds). The CDN can evict objects sooner. Errors, signed-in visitors and cookie-bearing requests opt out. Already cached bytes can outlive a channel rollback.

## Read the public endpoints

Under `/releases/{product}` the package provides these GET resources.

| Path | Response |
| --- | --- |
| `/channels/stable.json` | Selected release ID, version, publication time, manifest URL and SHA-256 of the response bytes. Substitute any promoted channel. |
| `/versions/{releaseId}/release.json` | `releases.v1` with per-artifact OCI-style descriptors containing `mediaType`, `digest`, `size` and `urls` |
| `/versions/{releaseId}/SHA256SUMS` | One checksum and filename per line |
| `/index.json` | Publication history in descending creation order. Follow `next` for older entries. |
| `/feed.json` | JSON Feed 1.1 with public attachments and optional `next_url` |

For a reproducible installation, resolve the channel once, verify the manifest bytes, then verify the selected artifact before using it. Keep the resolved release ID and digests for retries.

## Serve automatic updates

Only signed releases with semantic versions qualify. After the first key is enrolled, all new publications for that product require an active signing key. Retire a key to stop new publications while preserving old releases. Revoke a compromised key to exclude all its releases and update the trust settings on your clients. See [publisher signatures](signing.md).

Promote a candidate after testing it on a separate channel such as `beta`. The `stable` channel rejects SemVer prereleases. This example assumes both builds are signed and meet the minimum version.

```ts
await client.actions.promoteRelease({
  product: "demo", channel: "stable", releaseId: "build-43",
  percent: 10, fallbackReleaseIds: ["build-42"], minimumVersion: "1.0.0",
});
```

Promotion replaces the entire channel policy. Omitting the optional fields selects a full rollout with no fallbacks or minimum. For a staged rollout send a persistent random installation identifier in `X-Release-Cohort`. The [cohort calculation](compatibility.md) keeps participants in the rollout as the percentage grows. Other clients, including requests without the header, use the explicitly approved fallbacks in order. A staged rollout requires a fallback. Clients with an incompatible primary also try those fallbacks. A rollout controls recommendations only. All available releases are public.

A custom updater can request a target under the product URL.

```text
GET /releases/demo/updates/stable/resolve.json?os=linux&architecture=amd64&role=compiler&abi=wasm:1&capability=host:2&capability=files&current=1.0.0
```

Repeat `capability` for each supported feature. Optional `libc` and `variant` refine the match. The response includes the selected artifact, a version manifest URL and digest, the minimum version and a `required` flag for clients below that minimum. The client decides how to enforce it. A current or newer installation gets HTTP 204. No compatible release gives HTTP 404. See [compatibility rules](compatibility.md) and [native feed URLs and signing requirements](feeds.md).

Verify the full manifest with independently trusted keys and select from the verified artifacts before downloading. Keep the resolved release ID, manifest digest and artifact digest together for retries. Rollback moves a channel and never instructs clients to downgrade.

Use `withdrawRelease` to remove a release from all channels and public listings permanently. Its version routes return HTTP 410 at the origin. Withdrawal cannot recall cached downloads, public Files URLs, third-party links or installed copies.

### Measure downloads

On Spacefast, count successful GET requests to the versioned download paths in edge logs. Group by path and country, and separate cache hits from misses. Retries can count more than once. Direct links use the remote host’s logs. Measuring installations, running versions and update failures requires client reporting.

## Render downloads

```tsx
import { channelDownloads } from "@spacepress/releases/server";
import { DownloadPicker } from "@spacepress/releases/ui";

export default async function Downloads() {
  const assets = await channelDownloads("demo", "stable");
  return <DownloadPicker assets={assets} />;
}
```

Use `<CopyChecksum sha256={digest} />` from the same UI entry point for a standalone copy button. The picker handles an empty channel and includes the checksum as selectable text.
