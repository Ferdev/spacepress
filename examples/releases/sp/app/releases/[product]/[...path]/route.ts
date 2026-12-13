import type { RouteRequest } from "spacepress";
import { serveRelease } from "../../../../lib/server.spacepress";

export const access = "anyone";

export async function GET(request: RouteRequest) {
  return await serveRelease(request);
}
