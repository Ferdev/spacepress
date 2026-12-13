# Downloads Space

Run your own open-source downloads site by copying this directory. The same app serves a download page, version history, checksums, signed manifests and update feeds for multiple products. Each installation owns its files, release history, publisher keys and channels.

## Run locally

Use a SpacePress compiler with `fields()` support and the matching PHP runtime for verified downloads. From this directory, run `spacepress dev`. No package install is required. From a SpacePress checkout you can also run `cargo build --locked` and `target/debug/spacepress dev examples/releases` from the repository root.

Edit [the catalog](sp/catalog.ts) to change the publisher, products and channels displayed on the homepage. The sample lists Spacefast CLI and SpacePress. A new site starts empty. Publishing makes a version public. Promoting it to a displayed channel makes it appear on the homepage. The catalog controls presentation only. All published releases are public.

Run `spacepress check` and `spacepress build --frozen` before publishing. On Spacefast, use an sf CLI and runtime that support this compiler version. Publish this project directory as a Space and connect the domain to that Space. The app builds links from its installed WordPress home URL. Check that the home URL matches the canonical HTTPS origin before signing a release.

## Connect a release job

The trusted release job calls the site's generated actions. Supply these settings to the job only. Keep keys, application passwords and unpublished artifacts outside the site directory.

| Setting | Value |
| --- | --- |
| `DOWNLOADS_ORIGIN` | HTTPS origin of your installation. The intended Spacefast origin is `https://downloads.spacefast.com`. Local tests can use an HTTP loopback origin. |
| `DOWNLOADS_AUTH` | A dedicated WordPress administrator’s `username:application-password` from the job’s secret store |
| `DOWNLOADS_KEY_ID` | Stable publisher key name, for example `cli-2026` |
| `DOWNLOADS_KEY_FILE` | Path to the Ed25519 private PEM mounted in the signing job |

Use Node.js 22.23.4 or newer. Enroll the public SPKI PEM once per product. Distribute that public key to the updater independently.

```sh
node scripts/release.mjs enroll spacefast-cli /keys/cli-public.pem
```

For Spacefast CLI, pass the trusted build output from the existing GitHub release job. The converter reads the local manifest offline, requires the complete target set and versioned URLs, and preserves each archive's digest. It does not authenticate a manifest acquired from the network. The first command only prepares data. The second signs it and publishes it to the configured site.

```sh
node scripts/spacefast-cli.mjs /artifacts/distribution-v1.json > /tmp/publication.json
node scripts/release.mjs publish /tmp/publication.json
```

The default is direct GitHub delivery. Add `--mode proxy` to the converter for a verified, cacheable mirror. For other products, prepare [publication JSON](api.md) with your own artifact names and hashes. The publication command accepts a file or `-` for stdin.

Promote in a separate step. For example, to offer CLI version 1.2.3 to all stable users after testing, save this policy as `promotion.json` in the release job.

```json
{ "product": "spacefast-cli", "releaseId": "v1-2-3", "channel": "stable" }
```

Run `node scripts/release.mjs promote promotion.json`. This replaces the channel policy. For a gradual rollout include a percentage and explicit fallback release IDs. Inspect the channel before retrying an interrupted operation. Every installation uses its own origin and enrolled keys.

## Check the installation

- Open `/` and verify the download links and SHA-256 values.
- Read `/releases/spacefast-cli/channels/stable.json` for the promoted version and manifest digest.
- Request `/releases/spacefast-cli/updates/stable/resolve.json?os=linux&architecture=amd64&role=cli` to resolve an update.
- [Verify the manifest and downloaded bytes](signing.md) before installation. The existing Spacefast CLI discovery protocol remains separate.

See the [generated actions and public URLs](api.md), [platform matching](compatibility.md) and [native feeds](feeds.md). Run `npm test` locally. The repository's WordPress suite also runs the generated client against an isolated installation with a temporary key pair.
