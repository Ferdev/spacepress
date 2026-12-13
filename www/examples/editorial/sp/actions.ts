import { mutation } from "spacepress";
import { HttpError } from "spacepress/server";
import { articles } from "./schema";

export const clap = mutation({ access: "anyone", input: { articleId: articles.id } }, async ({ db }, { articleId }) => {
  const article = await db.articles.get(articleId);
  if (!article) throw new HttpError(404, "not_found", "Article not found");
  const existing = await db.system.claps.get({ articleId });
  if (existing) {
    const updated = await db.system.claps.update(existing.id, { count: existing.count + 1 });
    return { count: updated.count };
  }
  const created = await db.system.claps.create({ articleId, count: 1 });
  return { count: created.count };
});
