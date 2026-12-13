import { createPublishRelease, createPromoteRelease, createWithdrawRelease, createSetReleasePublisher } from "@spacepress/releases/server";

export const publishRelease = createPublishRelease();
export const promoteRelease = createPromoteRelease();
export const withdrawRelease = createWithdrawRelease();
export const setReleasePublisher = createSetReleasePublisher();
