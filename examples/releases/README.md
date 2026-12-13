# Software releases

This example installs [@spacepress/releases](../../packages/releases/README.md) from this checkout. From the repository root, build the compiler with `cargo build --locked`, then run:

```sh
npm ci --prefix examples/releases --ignore-scripts
target/debug/spacepress build examples/releases
tsc -p examples/releases
php -d memory_limit=512M tests/php/releases_test.php examples/releases/sp/dist/wp-content
node tests/differential/client/drive.mjs examples/releases/sp/dist/wp-content/plugins/spacepress-app-releases/sp/app/client/releasedownload.*.js packages/releases/test/ui.mjs
```

The test boots an isolated WordPress site. It publishes files, direct links and proxied downloads, then moves the stable channel forward and back. It also generates temporary Ed25519 keys in Node, signs publications, verifies the WordPress manifests, requests Tauri, Sparkle and Electron feeds, and exercises rollout cohorts, compatibility, key rotation and withdrawal. See [publisher setup](../../packages/releases/signing.md) and [native updater configuration](../../packages/releases/feeds.md). To run your own site, use `target/debug/spacepress dev examples/releases`. Publish a release for product `demo` and promote it to `stable` using the package instructions. The home page shows that channel. Refresh the local dependency with `npm ci --prefix examples/releases --ignore-scripts` after editing package sources.
