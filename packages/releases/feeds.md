# Native update feeds

A desktop app can use its existing updater with a SpacePress release channel. The site selects one full installer or archive per request. Your build pipeline still signs and packages the app.

## Publish an update

Enroll a publisher key, then publish a signed release with a semantic version such as `1.4.0`. Set `platform.os` and `platform.architecture` on each updater artifact. Use the same values in the feed URL. Choose one artifact per updater and platform so the choice is unambiguous. Add the updater fields before signing the release.

| Artifact `updater` | Additional fields | Source |
| --- | --- | --- |
| `tauri` | `signature` | The trimmed contents of the Tauri updater bundle’s `.sig` file |
| `sparkle` | `signature`, `build` | The base64 `sparkle:edSignature` from Sparkle’s `sign_update` and the app’s `CFBundleVersion` as a string |
| `electron` | `sha512` | The installer’s base64 SHA-512 from electron-builder’s `files` entry |

Keep the ordinary hexadecimal `sha256` and byte size for every artifact. Compute the hashes and signatures over the exact bytes that will be downloaded. SpacePress checks the publisher proof and validates the shape of the updater metadata. The native app verifies its download using its own updater settings. Keep all private signing keys on the build worker.

Promote the release to a channel after testing. The URLs below use product `demo` and channel `stable`. Replace the host, product, channel, OS and architecture with your own values. For staged rollouts, send a stable random installation token in the optional `X-Release-Cohort` header. Keep personal identifiers out of that token. Clients without a token follow the configured fallback during a partial rollout.

## Tauri

Point the [Tauri updater](https://v2.tauri.app/plugin/updater/#dynamic-update-server) at the dynamic endpoint. Use Tauri's platform names in the release metadata when using its URL variables, for example `darwin` and `aarch64`.

```text
https://example.org/releases/demo/updates/stable/{{target}}/{{arch}}/tauri.json?current={{current_version}}
```

The endpoint returns HTTP 204 when the selected version is no newer than the installed version. An update returns JSON with `version`, `pub_date`, `url` and `signature`. Configure the updater's public key in the app. Copy the signature file's contents directly, without another round of base64 encoding.

## Sparkle

For a macOS app with platform `darwin` and architecture `arm64`, set `SUFeedURL` to the appcast address.

```text
https://example.org/releases/demo/updates/stable/darwin/arm64/appcast.xml
```

The [Sparkle appcast](https://sparkle-project.org/documentation/publishing/) uses `build` for `sparkle:version` and the release version for `sparkle:shortVersionString`. Use a monotonically increasing build number with up to three numeric parts, such as `153` or `153.1`. Set `SUPublicEDKey` in the app. The enclosure carries the archive signature. Apps requiring a separately signed appcast through `SURequireSignedFeed` need a different publication flow.

## Electron

Use [electron-updater’s generic provider](https://github.com/electron-userland/electron-builder/blob/master/packages/electron-updater/src/providers/GenericProvider.ts) with a base directory for each platform. For a Windows x64 build, the electron-builder configuration can contain the following.

```yaml
publish:
  provider: generic
  url: https://example.org/releases/demo/updates/stable/windows/x64/
```

Use `windows`, `darwin` or `linux` for the OS and Electron's architecture names, such as `x64` or `arm64`. Keep the provider's default channel name `latest`. Choose the SpacePress channel in the URL. The provider [appends a platform filename](https://github.com/electron-userland/electron-builder/blob/master/packages/electron-updater/src/providers/Provider.ts) to request the YAML document.

| Platform | Filename |
| --- | --- |
| Windows | `latest.yml` |
| macOS | `latest-mac.yml` |
| Linux x64 | `latest-linux.yml` |
| Linux on other architectures | `latest-linux-{arch}.yml`, such as `latest-linux-arm64.yml` |

The [update document](https://github.com/electron-userland/electron-builder/blob/master/packages/builder-util-runtime/src/updateInfo.ts) includes one file in `files`, the release date, version and legacy `path` and `sha512` fields. Publish a full installer supported by the target updater, such as a ZIP for macOS. This feed does not publish differential blockmaps. Keep platform code signing enabled.
