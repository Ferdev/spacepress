// Explicit operations for a trusted release job. The manifest never selects the destination.
import { readFileSync } from "node:fs";
import { createClient, SpacePressError } from "../sp/_generated/client/client.js";
import { signRelease } from "../sp/lib/signing.js";

export function site(origin, credential) {
  const url = new URL(origin);
  const local = url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if ((!local && url.protocol !== "https:") || url.href !== url.origin + "/") {
    throw new Error("Set DOWNLOADS_ORIGIN to an HTTPS origin without a path or credentials.");
  }
  if (!credential?.includes(":")) throw new Error("Set DOWNLOADS_AUTH to username:application-password.");
  const authorization = "Basic " + Buffer.from(credential).toString("base64");
  return createClient({
    url: url.origin + "/wp-json",
    headers: { Authorization: authorization },
    fetch: (target, options) => {
      if (new URL(target).origin !== url.origin) throw new Error("Unexpected destination.");
      return fetch(target, { ...options, redirect: "error", signal: AbortSignal.timeout(30000) });
    },
  }).actions;
}

export async function publish(actions, input, keyId, privateKey) {
  if (!keyId || !privateKey || input.proof) throw new Error("Provide an unsigned publication, key ID and Ed25519 key.");
  return actions.publishRelease(signRelease(input, keyId, privateKey));
}

if (import.meta.main) {
  try {
    const [, , command, ...args] = process.argv;
    const { DOWNLOADS_ORIGIN, DOWNLOADS_AUTH, DOWNLOADS_KEY_ID, DOWNLOADS_KEY_FILE } = process.env;
    const actions = site(DOWNLOADS_ORIGIN, DOWNLOADS_AUTH);
    let result;
    if (command === "enroll" && args.length === 2 && DOWNLOADS_KEY_ID) {
      result = await actions.setReleasePublisher({
        product: args[0], keyId: DOWNLOADS_KEY_ID, status: "active", publicKey: readFileSync(args[1], "utf8"),
      });
    } else if (command === "publish" && args.length === 1 && DOWNLOADS_KEY_FILE) {
      const input = JSON.parse(readFileSync(args[0] === "-" ? 0 : args[0], "utf8"));
      result = await publish(actions, input, DOWNLOADS_KEY_ID, readFileSync(DOWNLOADS_KEY_FILE));
    } else if (command === "promote" && args.length === 1) {
      result = await actions.promoteRelease(JSON.parse(readFileSync(args[0], "utf8")));
    } else {
      throw new Error("Check the operation, arguments and signing configuration in README.md.");
    }
    process.stdout.write(JSON.stringify(result) + "\n");
  } catch (error) {
    // Invalid JSON, HTTP bodies and environment values may contain sensitive data.
    console.error(error instanceof SpacePressError ? `Downloads request failed (HTTP ${error.status}).` :
      "Could not complete the release operation. Check the command, origin, credentials, signing key and input.");
    process.exitCode = 1;
  }
}
