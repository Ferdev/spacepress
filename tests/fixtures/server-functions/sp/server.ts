import { query, mutation, job, cron, table, f, files, type InferInsertModel } from "spacepress";
import { HttpError } from "spacepress/server";

export const notes = table({ title: f.text(), stamped: f.text().optional() }, { access: { read: "anyone" } });
export const ticks = table({ by: f.text() }, { access: { read: "anyone" } });

// Reads: the input is the parameter type; an optional field takes its destructuring default.
export const recent = query({ access: "anyone" },
  async ({ db }, { limit = 2, prefix }: { limit?: number; prefix?: string }) => {
    const rows = await db.notes.list({ orderBy: { id: "desc" }, limit });
    return rows.map((row) => (prefix ?? "") + row.title);
  });

export const notePage = query({ access: "anyone" },
  async ({ db }, { cursor }: { cursor?: string }) =>
    await db.notes.paginate({ keyset: "desc", cursor: cursor ?? null, columns: { title: true }, limit: 2 }));

export const orderedPage = query({ access: "anyone" }, async ({ db }) => {
  let direction: "asc" | "desc" = "asc";
  const page = await db.notes.paginate({ keyset: direction, limit: (direction = "desc", 1) });
  return { first: page.rows[0]?.title, direction };
});

// Writes in one transaction, and queues a job on its own export.
export const add = mutation({ access: "anyone", rateLimit: "3/min" },
  async ({ db }, { title, fail = false }: { title: string; fail?: boolean }) => {
    if (title.length > 20) throw new HttpError(422, "invalid_input", "title must be at most 20 characters", "/title");
    const row = await db.system.notes.create({ title });
    await stamp.enqueue({ id: row.id }, { key: `note-${row.id}` });
    if (fail) throw new HttpError(409, "rolled_back", "the write and its job roll back together");
    return { id: row.id };
  });

// A mutation open to anyone with no rateLimit gets the default.
export const open = mutation({ access: "anyone" }, async () => 1);

export const stamp = job({ retries: 1 }, async ({ db }, { id }: { id: number }) => {
  await db.notes.update(id, { stamped: "yes" });
});

export const hourly = job({ every: "1h" }, async ({ db }) => {
  await db.ticks.create({ by: "every" });
});

export const nightly = cron("0 3 * * *", async ({ db }) => {
  await db.ticks.create({ by: "cron" });
});

// Structured input: the site checks it against the parameter type, not only the scalars.
export const tag = mutation({ access: "anyone", rateLimit: false },
  async (_ctx, { who, tags, note }: { who: { name: string; age?: number }; tags: string[]; note: string | null }) =>
    `${who.name}:${tags.join(",")}:${note ?? "none"}`);

// A table and an action share validation. Storage identity and indexes are local to the table.
const labelFields = {
  label: f.text().min(2).max(12).pattern(/^[a-z]+$/).validate((value) => value === "reserved" ? "Reserved label" : true),
  tone: f.select(["plain", "loud"]).default("plain"),
};
export const labels = table({
  ...labelFields,
  code: f.text().max(8).unique(),
  slug: f.slug({ source: "label" }).optional(),
  lines: f.repeater({ title: f.text().access({ read: "editor" }), count: f.integer().min(1).default(1) }),
});
export const pdfs = files({ accept: ["application/pdf"], maxBytes: 12345 });

const previewFields = {
  id: labels.id,
  code: labels.code,
  ...labelFields,
  prefix: f.text().optional(),
  slug: labels.slug,
  note: f.text().optional().default(null),
  lines: labels.lines,
  attachment: f.file(pdfs).optional(),
  scale: f.json<"auto" | number>().optional(),
  meta: f.group({ tags: f.json<string[]>(), comment: f.text().optional() }),
};

function previewText(input: f.infer<typeof previewFields>) {
  return (input.prefix ?? "") + input.label + ":" + input.tone;
}

export const previewLabel = query({ access: "anyone", input: previewFields },
  async (_ctx, input) => ({
    slug: input.slug ?? "absent", note: input.note,
    name: previewText(input), lines: input.lines, meta: input.meta, missing: input.prefix === undefined,
  }));

export const submitLabel = mutation({ access: "anyone", input: { label: labels.label, tone: labels.tone } },
  async (_ctx, { label, tone }) => label + ":" + tone);

function draft(input: InferInsertModel<typeof labels>) {
  return input.lines;
}

export const draftLines = query({ access: "anyone" },
  () => draft({ code: "abc", label: "hello", lines: [{ title: "book" }] }));

// The same selected columns can be stored, nested and sent to a handler.
const labelCopy = { sourceId: labels.id, code: labels.code, tone: labels.tone };
export const labelCopies = table(labelCopy);
const copyInput = { primary: f.group(labelCopy), more: f.repeater(labelCopy) };

function unsent(input: f.input<typeof copyInput>) {
  return input.primary.tone ?? "omitted";
}

export const copyLabel = mutation({ access: "anyone", input: copyInput },
  async ({ db }, { primary, more }) => {
    const row = await db.system.labelCopies.create(primary);
    return {
      tone: row.tone,
      other: more[0]?.tone ?? "none",
      before: unsent({ primary: { sourceId: 1, code: "draft" }, more: [] }),
    };
  });
