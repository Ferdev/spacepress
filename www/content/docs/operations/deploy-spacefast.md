---
uid: zr_41c9d0b1a28e7f34c001
title: Deploy on Spacefast
description: Check a SpacePress project, publish a preview to a Space, and promote the reviewed version.
order: 3
status: published
publishedAt: 2026-11-21T10:00:00.000Z
---
[Spacefast](https://spacefast.com/docs/build) compiles your project and runs it on managed WordPress. Use the Spacefast CLI (`sf`) to publish source files. For WordPress sites where you install the SpacePress plugin yourself, follow the [WordPress deployment guide](/docs/operations/cli-and-deploy#preview-a-deployment).

## Check the project

Start in the directory that contains `spacepress.config.ts`. Install the Spacefast CLI and sign in to a team that can publish SpacePress apps.

```bash
npm install --save-dev spacefast
npx sf login
npx sf whoami
```

Check the account and team in the output. Keep the project's [migration history and lockfiles](/docs/getting-started/project-structure#what-to-commit) in Git.

If you use [React islands](/docs/core/pages-and-islands#publish-a-react-island-from-source)
or configured browser entries, install your project dependencies and run
`npx spacepress frontend` before `sf check`. Repeat this step after browser code
changes and in a clean CI checkout. Run the check and publish from that same
directory so the source bundle includes the generated browser files.

```bash
npx sf check
```

Resolve any compiler diagnostics before uploading. If you also edit pages in
WordPress, [sync saved changes](/docs/integrations/markdown-sync) before you
publish changes to their source files.

## Publish a preview

For an existing Space, replace `my-space` with its ID or URL. The preview target leaves the live version in place.

```bash
npx sf publish --space my-space --target preview --wait
```

Open the returned preview URL. Check the home page and a route that reads data.
Follow a [root-relative link](/docs/core/pages-and-islands#navigate-with-link)
and confirm you stay on the preview host. If you use an island, interact with it,
navigate away and return with the browser's Back button. Check that the controls
still work and that server content appears once. For a form, submit a test entry
and check the result in the preview. Record the version ID you tested.

Spacefast provides the hosted dashboard and navigation. In
[SpacePress Admin](/docs/operations/admin), a saved page revision can show the
Spacefast build it came from. Restoring a page revision changes content.
Use promotion to switch the live build.

## Promote the reviewed version

Promotion changes the live site. After approval, replace `v12` with the reviewed version ID and use the same Space as the preview.

```bash
npx sf promote v12 --space my-space
```

Open the live URL and verify the same routes. Run `npx sf docs runtimes/spacepress` for the Spacefast runtime guide.
