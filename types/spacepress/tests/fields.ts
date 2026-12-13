import type { PageProps } from "spacepress/app";
import { f, fields, mutation, query, table, type InferFields, type MutationCtx, type QueryCtx } from "spacepress";
import { expectType, type Equal } from "./inference";
import { authors, items, posts } from "./schema";

const line = fields({
  itemId: items.id,
  unit: items.unit,
  note: f.text().optional(),
});
const entries = table(line);
const definition = fields({
  owner: authors.id,
  title: posts.title,
  quantity: items.quantity,
  expiresOn: items.expiresOn,
  format: f.select(["short", "full"]).default("short"),
  tags: f.json<{ label: string }[]>(),
  line: f.group(line),
  others: f.repeater(line).max(5).optional(),
});

type Line = { itemId: number; unit: "pcs" | "g" | "kg"; note: string | null };
type Input = {
  owner: number;
  title: string;
  quantity: number;
  expiresOn?: string;
  format: "short" | "full";
  tags: { label: string }[];
  line: Line;
  others?: Line[];
};
expectType<Equal<InferFields<typeof definition>, Input>>();
expectType<Equal<Pick<typeof entries.$inferSelect, keyof Line>, Line>>();

const write = mutation(
  {
    input: definition,
    access: ({ data }) => {
      expectType<Equal<typeof data, undefined>>();
      return data === undefined;
    },
    idempotent: true,
    destructive: false,
  },
  async (ctx, input) => {
    expectType<Equal<typeof ctx, MutationCtx>>();
    expectType<Equal<typeof input, Input>>();
    return input.quantity;
  },
);
const minimal = { owner: 1, title: "Lunch", tags: [], line: { itemId: 3 } };
expectType<Equal<ReturnType<typeof write>, Promise<number>>>();
write(minimal);
write({ ...minimal, expiresOn: "2026-03-01", others: [{ itemId: 1, note: null }, { itemId: 2, unit: "g" }] });
// @ts-expect-error An implicit id becomes a required argument when copied.
write({ title: "Lunch", tags: [], line: { itemId: 3 } });
// @ts-expect-error Top-level optional fields can be omitted but do not accept null.
write({ ...minimal, expiresOn: null });
// @ts-expect-error A default does not widen the select options.
write({ ...minimal, format: "detailed" });
// @ts-expect-error JSON values retain their generic type.
write({ ...minimal, tags: [1] });
// @ts-expect-error Required nested fields remain required.
write({ ...minimal, line: {} });
// @ts-expect-error A referenced select retains its options.
write({ ...minimal, others: [{ itemId: 1, unit: "oz" }] });

const read = query(
  { access: ({ user }) => user !== null, input: { title: posts.title, limit: f.integer().default(1) } },
  async (ctx, input) => {
    expectType<Equal<typeof ctx, QueryCtx>>();
    expectType<Equal<typeof input, { title: string; limit: number }>>();
    return input.title;
  },
);
expectType<Equal<Parameters<typeof read>, [{ title: string; limit?: number }]>>();
expectType<Equal<ReturnType<typeof read>, Promise<string>>>();

const lookup = query({ input: fields({ seo: posts.seo }) }, (_, input) => input.seo);
lookup({ seo: {} });
expectType<Equal<ReturnType<typeof lookup>, Promise<{ metaTitle: string | null; noindex: boolean } | undefined>>>();

// @ts-expect-error A literal is neither a field builder nor a column.
fields({ version: "1.0" });
// @ts-expect-error A handler annotation cannot replace the declared input.
mutation({ input: line }, (_, input: { itemId: string }) => input.itemId);
const malformed = { input: { id: 1 }, agents: false };
// @ts-expect-error Invalid field records cannot fall through to the legacy overload.
query(malformed, () => 1);

const legacy = query({ access: "anyone" }, (_, input: { key: string }) => input.key);
expectType<Equal<Parameters<typeof legacy>, [{ key: string }]>>();
expectType<Equal<ReturnType<typeof legacy>, Promise<string>>>();

const legacyWrite = mutation({ idempotent: true }, (ctx, input: { key: string }) => {
  expectType<Equal<typeof ctx, MutationCtx>>();
  return input.key;
});
expectType<Equal<Parameters<typeof legacyWrite>, [{ key: string }]>>();

const structured = table({
  lines: f.repeater(line).min(1),
  sections: f.blocks({ card: { label: f.text().default("Note"), body: f.text() } }),
});
const create: typeof structured.$inferInsert = { lines: [{ itemId: 1 }], sections: [{ layout: "card", body: "Text" }] };
// @ts-expect-error Defaulted nested fields may be omitted, but layout-specific required fields may not.
const invalid: typeof structured.$inferInsert = { ...create, sections: [{ layout: "card" }] };

const explicitNull = query(
  { input: { payload: f.json<{ label: string } | null>(), limit: f.integer().optional().default(1) } },
  (_, input) => {
    expectType<Equal<typeof input, { payload: { label: string } | null; limit: number }>>();
    return input.payload;
  },
);
explicitNull({ payload: null });
// @ts-expect-error A required JSON field with a nullable type is still required.
explicitNull({});

const search = fields({ category: f.select(["a", "b"]).optional(), limit: f.integer().default(20) });
expectType<Equal<PageProps<"/", typeof search>["search"], { category: "a" | "b" | null; limit: number }>>();
expectType<Equal<PageProps<"/", { key: string }>["search"], { key: string }>>();

const lookupFields = fields({ slug: posts.slug, note: f.text().optional().default(null) });
expectType<Equal<InferFields<typeof lookupFields>, { slug?: string; note: string | null }>>();
const lookupPost = query({ input: lookupFields }, (_, input) => input.note);
lookupPost({});
lookupPost({ slug: "hello", note: null });
expectType<Equal<ReturnType<typeof lookupPost>, Promise<string | null>>>();
