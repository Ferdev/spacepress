import { createPublishRelease, createPromoteRelease, createWithdrawRelease, createSetReleasePublisher } from "./lib/manage.spacepress";

export const publishRelease = createPublishRelease();
export const promoteRelease = createPromoteRelease();
export const withdrawRelease = createWithdrawRelease();
export const setReleasePublisher = createSetReleasePublisher();
