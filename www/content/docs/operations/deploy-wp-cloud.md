---
uid: zr_41c9d0b1a28e7f34c005
title: Deploy on Pressable & WordPress.com (WP Cloud)
description: Deploy a SpacePress app to Pressable or plugin-enabled WordPress.com sites running on WP Cloud using spacepress plugin and spacepress push.
order: 4
status: published
publishedAt: 2026-11-21T10:01:00.000Z
---
Use this guide if your [Pressable](https://pressable.com) or [WordPress.com](https://wordpress.com) site allows custom plugins and WordPress application passwords.

## Prerequisites

Check the [server requirements](/docs/operations/deploy-self-hosted#server-requirements). You need administrator access, HTTPS, and permission to install plugins. The deployment plugin requires PHP's `ZipArchive` extension.

## 1. Package and install the SpacePress plugin

Generate the uploadable host plugin (`spacepress.zip`):

```bash
npx spacepress plugin --out spacepress.zip
```

Upload and activate `spacepress.zip` in **wp-admin → Plugins → Add New Plugin → Upload Plugin**, or over SSH with WP-CLI:

```bash
wp plugin install spacepress.zip --activate
```

Activation tries to install Action Scheduler, Secure Custom Fields, Two Factor, and MCP Adapter. Open **SpacePress** in wp-admin and resolve any missing dependencies before you push.

## 2. Authenticate and deploy

Replace the example URL with your site URL. Sign in and [preview the deployment](/docs/operations/cli-and-deploy#preview-a-deployment).

```bash
npx spacepress login https://your-site.example
npx spacepress push --dry-run
```

After reviewing the target and the plan, check for [pending editor changes](/docs/integrations/markdown-sync).
A dry run skips the editor check. Run `npx spacepress push` to apply the migrations and activate the build. In CI, supply `SP_APP_PASSWORD` as a secret and pass `--site` explicitly.

## 3. Verify the site

Check the running site and its internal links.

```bash
npx spacepress doctor --site https://your-site.example --links
```

[Check the cache headers](/docs/core/pages-and-islands#check-a-public-response)
on a signed-out page. On a cacheable response from PHP, look for
`A8C-Edge-Cache: cache` and a positive `s-maxage`. This tells the edge it may
cache the response. A signed-in page should stay private.

## Serve prebuilt pages with nginx

The public nginx mirror is optional and off by default. Use it only on a fully
public site where the host can configure rewrites and return misses to
WordPress. Keep it off for membership sites and content that depends on a PHP
access check. Files in the uploads mirror can be requested directly.

1. Choose [public pages to prebuild](/docs/core/pages-and-islands#page-caching-on-wordpress)
   with server output. Ask the host to enable `SP_NGINX_STATIC_MIRROR=1` in
   the server environment, or define `SP_NGINX_STATIC_MIRROR` as `true` in
   `wp-config.php` where supported.
2. After publishing, check that Action Scheduler finishes `sp_prebuild`.
   SpacePress writes HTML under `wp-content/uploads/v/<build>/` and switches
   the `uploads/c` symlink to the completed build. It copies generated assets
   and client files into `uploads/a/sp/`. These paths assume the default uploads directory.
3. Have the host route only anonymous `GET` and `HEAD` requests for eligible
   pages to the mirror. For example, `/notes/` maps to `/wp-content/uploads/c/notes/index.html`.
   Keep requests with authentication, cookies or query parameters on WordPress.
   Return missing files to WordPress with `static_file_404=wordpress` so a
   page can render while its replacement is built.
4. Compare a signed-out page with the WordPress response. Edit the content
   and verify the updated page both before and after the next prebuild.

Private and coming-soon settings can revoke the active symlink. Previously
published files and cached copies may remain accessible. Before restricting
the site, have the host stop serving the mirror and clear public caches.

## WP Cloud hosting notes

- **Image sizes.** On public WP Cloud sites, SpacePress uses [same-domain image transformations](https://wp.cloud/docs/performance/image-optimization/image-transformation/) for local images under `/wp-content/uploads/`. Named sizes follow the focal point without writing extra `sp_*` files. An enabled Jetpack Image CDN keeps handling sizes as before. Private attachments, protected uploads (`wp_uploads`), preview paths, signed URLs and offloaded media skip WP Cloud transformations.
- **Build store location:** By default, the plugin stores builds under `wp-content/spacepress-store-<random-hex>`. Ask your host to block web access to that directory or set `SP_STORE_DIR` to a private, writable directory outside the web root.
- **Root static files (`.js`, `.wasm`, `.txt`):** WP Cloud's nginx edge serves top-level static file extensions directly from `/srv/htdocs/` before reaching PHP. If your app ships custom browser bundles or WebAssembly assets under `public/` (such as `public/site.js` or `public/compiler.wasm`), copy them into `/srv/htdocs/` during release and purge edge cache so nginx serves them directly from the CDN.
- **Avoid `/files/` for public assets:** WP Cloud reserves `/files/*` for legacy WordPress Multisite rewrites. Place downloadable assets in another path (for example, `public/downloads/` or `public/playground-plugins/`).
- **Rollbacks:** Earlier builds stay in the site's build store so you can switch back to a previous release in `wp-admin` without re-uploading. Switching code does not revert applied SQL migrations.
