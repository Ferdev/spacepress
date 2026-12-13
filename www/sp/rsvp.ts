import { f, mutation } from "spacepress";

export const previewRsvp = mutation(
  {
    access: "anyone",
    rateLimit: "60/min",
    input: { seats: f.integer().min(1).max(5) },
  },
  (_, { seats }) => ({ seats, remaining: 5 - seats }),
);
