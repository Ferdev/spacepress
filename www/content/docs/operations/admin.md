---
uid: zr_626d1bb925432e521de2
title: SpacePress Admin
description: Native content editing and experimental Gutenberg collaboration.
order: 6
status: published
publishedAt: 2026-11-22T00:00:00.000Z
---

Open `/wp-admin/new/` after [starting local WordPress](/docs/getting-started/installation). In the starter, open **Notes** and edit a sample note. The public page at `/notes` shows the saved changes. Use [Markdown sync](/docs/integrations/markdown-sync) to bring edits back into Git.

## Content editing

SpacePress Admin uses the WordPress block editor, typed native REST fields, and SpacePress's existing authorization for native content collections. Taxonomy assignments use native REST taxonomy properties. Classic wp-admin continues to use Secure Custom Fields.

If a plugin hides a collection's taxonomy from core REST, SpacePress uses its own form and API to preserve the assignments.

## Edit the page you are viewing

In local development, sign in from the bar on the public page and choose **Edit**. On a Space, use **Edit** in the Space Bar. For supported records, Gutenberg opens at the visible top-level block. Choose **Back to page** after saving. **Revisions** lets you compare saved versions when the content type keeps them.

The canvas shows the compiled site layout and page styles where available. Navigation, footers and other layout elements provide context and stay outside the saved blocks. Layout scripts and navigation stay inactive. Toggle **Use page styles** to work without the surrounding design.

Use **Editing mode** to choose how the canvas responds.

| Mode | What you can do |
| --- | --- |
| Content | Edit text, images, links and props while keeping the block layout locked. |
| Design | Insert, duplicate and move blocks subject to the document's locks. |
| Interact | Try React controls with the current draft props. Press Escape or choose **Back to editing** to return. Native form navigation and link navigation are suppressed. App handlers run and can write real data. |

In Design, open **Component library** to preview a registered component in the site's styles. The library uses the first reusable example of each type on the page, or the component's initial field values when no example is available. Inserting a copy gives it independent fields. The library respects the target container's allowed blocks and single-use rules.

Select a block and open **Block placement** to select its parent or a child, insert a block or move it relative to a destination. Pick the destination on the canvas or in List View. Block locks and container rules still apply. For control over rows and columns, select a Grid and switch item position to **Manual**. This uses Gutenberg's experimental grid controls.

Choose **Focus section** to edit one top-level block at a time. The arrows step through sections. Select the position counter to open List View and jump to a section by name. Turn focus off to see the entire page again. A selection that spans blocks also reveals the full page.

For a deck with one block per slide, **Focus slide** starts automatically when the current component renders a slide with `.slide[data-slug]` or `aria-roledescription="slide"` at its root. Choose **Duplicate slide** beside the arrows to add a copy after the current slide, then edit its fields. Each top-level block occupies one position, including blocks inserted with Gutenberg’s **Block Inserter**.

To reuse an entire page, save first and choose **Create page from this**. Give the copy a title and an optional slug. Open the new draft to edit or publish it separately. The draft keeps the saved blocks and available layout. It lives in WordPress and has its own revision history. Creating a copy leaves your project files unchanged.

Pages rendered entirely by application code need editable content before Gutenberg can change them. Use a `page.md` document with core blocks or registered components for content you want editors to change.

### Collection fields and history

In a block that supports bindings, choose **Collection fields** and select a text field from the current post-backed record. The binding stores its field key. Editing the value updates the record's draft and uses its normal save, permissions and revision checks. Query loops, custom tables and fields with conditional read rules are excluded. Review a revision to see the values saved at that time.

On a hosted site that supplies a Spacefast version ID, **Spacefast version history** shows the current build and the five most recent saved revisions, excluding autosaves. Select a dated entry to open Gutenberg's comparison when visual revisions are available. Earlier saves without an ID show **Build unknown**. Saving or restoring content leaves the running build in place.

Sync editable pages before publishing code that changes their source. A sync writes the saved content back to the project. It leaves React state, handlers and the surrounding layout in code. Review conflicts before pushing. The next publish creates a Spacefast version.

## Sidebar icons

Set `ui: { icon: "calendar" }` in the options for a collection or table to add an icon beside its label. For example, use `calendar` for events, `people` for authors, `location` for venues and `postList` for articles. SpacePress Admin also accepts WordPress names such as `dashicons-admin-media`.

Custom collections and tables use text labels when you omit the icon. Built-in destinations and commerce items have their own icons.

## Gutenberg experiment defaults

SpacePress Admin enables the DataViews media modal inside its own editor. You can leave Gutenberg’s site-wide experiments at their defaults. The **New Dashboard experience** adds a separate WordPress widget screen. Spacefast supplies its own dashboard and navigation.

Keep **Real-time collaboration** opt-in. Before enabling it, check which collections support it and tell editors what other participants can see.

## Enable experimental collaborative editing

SpacePress Admin integrates Gutenberg 24.4.1's experimental collaborative editing on WordPress 7.1. Eligible editors can work on a document's title, blocks, and typed fields in the **Fields** panel together. Gutenberg supplies Yjs, cursors, presence, and HTTP sync. SpacePress handles saves, access checks, hooks, staged versions, and revisions.

<Steps>
<Step title="Pin Gutenberg">
Add `gutenberg: "24.4.1"` to `plugins` in `spacepress.config.ts`.
</Step>

<Step title="Build and install">
Build and install the artifact. Activate Gutenberg alongside the other plugins in the manifest.
</Step>

<Step title="Turn on the experiment">
In Gutenberg's **Experiments** settings, enable **Real-time collaboration**.
</Step>

<Step title="Try it">
Save a document, then open its SpacePress Admin editor in two separate WordPress user sessions.
</Step>
</Steps>

## Eligibility and save behavior

Each participant needs an ordinary WordPress session, the `unfiltered_html` capability, and permission to read and update the document. Scoped agent credentials cannot join sessions or read stored sync documents. Only the author can join an auto-draft before its first save. Users with create permission only use ordinary editing.

Collections need static read and update rules, a content column, and the default `wp/v2` REST namespace. WordPress posts and pages extended with `extend("posts", ...)` or `extend("pages", ...)` use ordinary editing because publishing permissions can differ between participants. Password-protected posts use ordinary editing. Field access rules at any depth and reference, media, file, or reference-list fields also disable collaboration.

The server enforces these restrictions on sync endpoints and stored documents. The relay carries opaque Yjs updates, which SpacePress cannot redact or authorize field by field. Hooks run as the user who saves. Participants see each other's WordPress profile name, avatar, and presence. Use ordinary editing if each participant's changes need separate save attribution.

A schema change starts a new sync history and hides the previous documents, which remain stored. Reload open editors after changing the schema. The classic editor retains ordinary edit locks for its Secure Custom Fields meta boxes, so a classic editing session can block a collaborative save. External API and MCP writes do not automatically appear in open collaborative editors.

To test collaboration on a disposable local WordPress site, run `tests/wp/coediting/run.sh`. Run `tests/php/run.sh coediting` to test the server access checks.

## Users

`/wp-admin/new/users` lists every account on the site's `wp_users` table. Once the host has added a Space member, two tabs split the list:

- **App users** (`/wp-admin/new/users/list/app`): the app's own accounts, whatever way they signed in (password, email code, passkey, an OpenID provider, Sign in with Spacefast). Administrators edit them, change their role, send a password reset, and with SpacePress Identity suspend, unsuspend and sign them out everywhere.
- **Space members** (`/wp-admin/new/users/list/members`): the rows a host keeps for the people of its Space, marked with the `_spacefast_principal_kind` user meta. They show their name and avatar, a `Managed by <host>` badge (the `SP_HOST_LABEL` constant or the `sp_host_label` filter; "Managed by the host" without one), their Space role, and a link to where the host manages them. Their email, password, role and existence are the host's: the admin refuses to change or delete them locally.

A member and an app user with the same email address keep separate accounts.

Sign-in providers come from the app's variables: `SP_IDENTITY_GOOGLE_CLIENT_ID` and `SP_IDENTITY_GOOGLE_CLIENT_SECRET` for Google, and `SP_IDENTITY_OIDC_ISSUER`, `SP_IDENTITY_OIDC_CLIENT_ID`, `SP_IDENTITY_OIDC_CLIENT_SECRET` and `SP_IDENTITY_OIDC_NAME` for another OpenID Connect provider with discovery and a UserInfo endpoint. Identity & Auth → Authentication shows each provider's redirect URI on the site's own domain, to register with the provider.

## Embedding the admin

Any admin route renders without its sidebar for a page that frames it:

```
https://<site>/wp-admin/new/users?embed=1&theme=dark
```

`theme` is `light` or `dark`. The admin keeps both parameters on every URL it navigates to. The framing page changes the theme by posting to the frame:

```js
frame.contentWindow.postMessage({ type: "spacepress:theme", theme: "light" }, "https://<site>");
```

The admin reads messages only from the window that frames it. It posts `{ type: "spacepress:ready", route }` to its parent once it listens, `{ type: "spacepress:route", route }` after each navigation, `{ type: "spacepress:title", title }` when the screen title changes, and `{ type: "spacepress:dirty", dirty }` as unsaved editor state changes.

The admin page sends `Content-Security-Policy: frame-ancestors 'self'` and never `X-Frame-Options`. Add the framing page's origin with the `sp_admin_frame_ancestors` filter. On a build a host mounts, the default list is empty and the host's own policy applies.

Embed from a page on the same site as the admin (for example `my.example.com` framing `space.example.com`). WordPress's sign-in cookies are `SameSite=Lax`, so a frame from another site is never signed in, and its sign-in screen sends `X-Frame-Options: SAMEORIGIN`.

## Find the editor for a page

A signed-in viewer can call the read-only WordPress ability \`<app>/editing-describe\`. Omit the input path to list destinations, or pass a local path such as \`{"path":"/notes/first"}\` to resolve the current record too.

The compiler binds a Markdown page to its stored Page, including a stable front matter ID. A canonical collection route uses the same lookup as the public page. A component that reads an article on the homepage does not give the article ownership of that page.

A host can use the returned record ID and collection or post type to open its editor. When \`current\` is null, omit the contextual edit action. A viewer can have an empty destination list. Ask again when the viewer or build changes, and use the normal access checks for each read and save.

Existing actions named \`editing-describe\` keep their behavior. Check for the ability metadata \`spacepress.editing\` equal to \`describe\` before using it as a discovery operation.
