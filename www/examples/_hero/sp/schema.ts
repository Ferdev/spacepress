// The table and the two actions that write it. Change anything and it is compiled again, here in your browser.
import { f, mutation, table } from "spacepress";

export const tasks = table({
  title: f.text().min(1).max(120),
  done: f.boolean().default(false),
}, { access: { read: "anyone", create: "anyone", update: "anyone", delete: "editor" } });

// Try it: add `priority: f.integer().default(0),` to the table above and watch a migration appear.

export const addTask = mutation(
  { access: "anyone", input: { title: tasks.title } },
  async ({ db }, { title }) => await db.tasks.create({ title }),
);

export const setDone = mutation(
  { access: "anyone", input: { id: tasks.id, done: f.boolean() } },
  async ({ db }, { id, done }) => await db.tasks.update(id, { done }),
);
