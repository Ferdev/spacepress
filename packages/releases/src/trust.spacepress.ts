import type { PublishRelease } from "./domain.spacepress";
import { validPublicKey as validKey, verifyRelease as verify } from "./signing.js";

export function validPublicKey(publicKey: string): boolean {
  return validKey(publicKey) === true;
}

export function verifyRelease(input: PublishRelease, publicKey: string): boolean {
  return verify(input, publicKey) === true;
}
