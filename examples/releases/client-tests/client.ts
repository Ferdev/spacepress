import type { PublishRelease } from "../sp/lib/domain.spacepress";
import type { promotion, publication } from "../sp/lib/schema.spacepress";
import type { InferFields } from "spacepress";
import type { PromoteReleaseInput, PromoteReleaseOutput, PublishReleaseInput } from "../sp/_generated/client/types";

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
declare function expectType<T extends true>(): void;

// A Node publisher can sign exactly what the generated client sends and the handler receives.
expectType<Equal<PublishRelease, PublishReleaseInput>>();
expectType<Equal<PublishRelease, InferFields<typeof publication>>>();

// The caller can omit rollout settings. The handler and its response always have the defaults.
const stable: PromoteReleaseInput = { product: "demo", channel: "stable", releaseId: "v1" };
expectType<Equal<Required<PromoteReleaseInput>, InferFields<typeof promotion>>>();
expectType<Equal<PromoteReleaseOutput, InferFields<typeof promotion>>>();
