import { createReleaseFiles, createReleases, createReleaseChannels, createReleasePublishers } from "./lib/schema.spacepress";

export const releaseFiles = createReleaseFiles();
export const releases = createReleases();
export const releaseChannels = createReleaseChannels();
export const releasePublishers = createReleasePublishers();
