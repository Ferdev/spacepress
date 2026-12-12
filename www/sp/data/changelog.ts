import type { Href } from "spacepress/app";

type Release = {
  id: string;
  title: string;
  date: string;
  dateLabel: string;
  compare: string;
  changes: { topic: string; href: Href; text: string }[];
};

export const releases: Release[] = [
  {
    id: "unreleased",
    title: "Unreleased",
    date: "",
    dateLabel: "On main since 1.0.1",
    compare: "v1.0.1...main",
    changes: [
      {
        topic: "Collection lists",
        href: "/docs/core/pages-and-islands#list-a-collection",
        text: "Use `CollectionLoop` to render typed items with the WordPress Query Loop. It handles pagination and automatically filters category and tag archives.",
      },
      {
        topic: "RSS and Atom",
        href: "/docs/core/pages-and-islands#feeds",
        text: "Collections with permalinks and their taxonomy terms get feeds automatically. Feeds only include content a signed-out visitor can read.",
      },
      {
        topic: "React links",
        href: "https://github.com/spacefast/spacepress/tree/main/packages/cli#links-in-react-and-native-pages",
        text: "Import `Link` from `spacepress/app` in React islands. Root-relative links stay on the preview host. On native pages, use `reloadDocument` for a full page load.",
      },
      {
        topic: "Document trees",
        href: "/docs/reference/language-support#recursive-type-aliases",
        text: "Server components can render nested blocks with recursive TypeScript aliases. A `switch` on a field like `block.kind` narrows the available properties in each case.",
      },
      {
        topic: "Block editing",
        href: "/docs/core/pages-and-islands#components-as-blocks",
        text: "Standalone and embedded editors load React blocks before opening saved content. Imported HTML stays in a Custom HTML block when conversion would change the markup.",
      },
      {
        topic: "Admin dashboard",
        href: "/docs/operations/admin#gutenberg-experiment-defaults",
        text: "The standalone dashboard shows shortcuts to your collections. Spacefast keeps its own dashboard and navigation on hosted sites.",
      },
      {
        topic: "Editor discovery",
        href: "/docs/operations/admin#find-the-editor-for-a-page",
        text: "Hosts can pass a local path to `<app>/editing-describe` to find the record behind a page and the editors available to the signed-in user.",
      },
      {
        topic: "Download tiles",
        href: "/docs/core/pages-and-islands#list-public-files",
        text: "The `FileList` component displays downloads as tiles. Ordinary lists of links keep their existing styles.",
      },
      {
        topic: "Image sizes",
        href: "/docs/operations/deploy-wp-cloud#wp-cloud-hosting-notes",
        text: "Public WP Cloud sites can serve named sizes and focal-point crops from the upload domain without storing extra image files.",
      },
      {
        topic: "WordPress REST API",
        href: "https://github.com/spacefast/spacepress/pull/746",
        text: "WordPress now handles requests that pass `rest_route` in the query string or a form submission, even when a SpacePress page matches the path.",
      },
      {
        topic: "Playground",
        href: "/play",
        text: "Successful builds show compiler hints and migration warnings separately from errors. Indexed WordPress fields no longer trigger advice to move them to a SQL table.",
      },
    ],
  },
  {
    id: "v1-0-1",
    title: "1.0.1",
    date: "2026-12-11",
    dateLabel: "December 11, 2026",
    compare: "v1.0.0...v1.0.1",
    changes: [
      {
        topic: "Type checking",
        href: "/docs/operations/cli-and-deploy#build-commands",
        text: "Run `spacepress check` without a `tsconfig.json`. Use `--json` to read TypeScript errors in `typeDiagnostics`.",
      },
      {
        topic: "Project layout",
        href: "/docs/getting-started/project-structure",
        text: 'Set `dir: "."` in `defineConfig` to keep application files at the project root instead of inside `sp/`.',
      },
      {
        topic: "Public downloads",
        href: "/docs/core/pages-and-islands#list-public-files",
        text: "Pass root-relative paths to `FileList` to link files in `public/`. Use the original filenames, including spaces.",
      },
      {
        topic: "Interactive lists",
        href: "/docs/core/pages-and-islands#use-client-interactive-islands",
        text: "List templates can filter a row’s children with `row.items.filter(item => item.done)` without reading an empty row during server rendering.",
      },
      {
        topic: "Markdown imports",
        href: "/docs/integrations/markdown-sync#references-and-terms",
        text: "With `seed: true`, `spacepress check` and `spacepress build` validate fields and resolve local references by slug. If a seed fails, all collections roll back together. Two-way sync still requires UIDs.",
      },
      {
        topic: "Private uploads",
        href: "/docs/reference/host-contract#hooks-a-host-implements-or-listens-to",
        text: "Hosts can set `sp_private_dir` to store private uploads outside the web root. Changing the directory leaves existing files in place.",
      },
      {
        topic: "Outgoing requests",
        href: "/docs/reference/host-contract#hooks-a-host-implements-or-listens-to",
        text: "Webhooks, Git dispatches and S3 uploads now follow the same network address restrictions as `fetch`.",
      },
      {
        topic: "Revision history",
        href: "/docs/reference/storage-migrations-revisions#revision-history",
        text: "Schema migrations keep the revisions table and restore it if a previous migration marked it as retired.",
      },
    ],
  },
  {
    id: "v1-0-0",
    title: "1.0.0",
    date: "2026-12-04",
    dateLabel: "December 4, 2026",
    compare: "v0.3.2...v1.0.0",
    changes: [
      {
        topic: "Upgrading from 0.3",
        href: "/docs/core/schema-and-storage#field-builders",
        text: "Use `f` for field builders, such as `f.text()`. Query and mutation handlers take context first and input second.",
      },
      {
        topic: "React islands",
        href: "/docs/core/pages-and-islands#react-islands-with-npm-packages",
        text: "Use React 19 and npm packages in interactive components. SpacePress can prerender islands with static props at build time and hydrate them in the browser.",
      },
      {
        topic: "Live updates",
        href: "/docs/integrations/astro-and-clients#react-hooks",
        text: "The `optimistic` callback in `useMutation` can read and update cached queries with `store.getQuery` and `store.setQuery`. Failed writes roll back those changes.",
      },
    ],
  },
];
