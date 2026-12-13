import { channelDownloads } from "@spacepress/releases/server";
import { DownloadPicker } from "@spacepress/releases/ui";

export default async function Downloads() {
  const assets = await channelDownloads("demo", "stable");
  return (
    <main>
      <h1>Download Demo</h1>
      {assets.length > 0 && (
        <p>Choose a platform for the stable release. Verify the SHA-256 checksum before installing.</p>
      )}
      <DownloadPicker assets={assets} />
    </main>
  );
}
