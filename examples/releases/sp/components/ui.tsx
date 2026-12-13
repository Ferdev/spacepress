import { ReleaseDownload, type DownloadAsset } from "./client";

export function DownloadPicker({ assets }: { assets: DownloadAsset[] }) {
  return <ReleaseDownload assets={assets} />;
}

export function CopyChecksum({ sha256 }: { sha256: string }) {
  return <ReleaseDownload assets={[]} sha256={sha256} />;
}
