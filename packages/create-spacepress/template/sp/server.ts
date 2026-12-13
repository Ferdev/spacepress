import { f, mutation } from "spacepress";

// The server validates input before calling the handler.
export const greet = mutation(
  { access: "anyone", input: { name: f.text().min(1).max(60) } },
  (_ctx, { name }) => ({ message: `Hello, ${name}!` }),
);
