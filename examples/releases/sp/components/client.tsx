"use client";

import { useState } from "react";

export type DownloadAsset = {
  name: string;
  platform: string;
  url: string;
  sha256: string;
  size: number;
};

export function ReleaseDownload({ assets, sha256 = "" }: { assets: DownloadAsset[]; sha256?: string }) {
  const [index, setIndex] = useState(0);
  const [message, setMessage] = useState("");
  const asset = assets[index];
  const checksum = asset?.sha256 ?? sha256;
  const change = (event: Event) => {
    setIndex((event.target as HTMLSelectElement).selectedIndex);
    setMessage("");
  };
  const copy = async () => {
    const value = checksum;
    try {
      await navigator.clipboard.writeText(value);
      if (value === checksum) setMessage("Checksum copied.");
    } catch {
      if (value === checksum) setMessage("Select the checksum and copy it manually.");
    }
  };

  return (
    <div className="release-download" style={{ overflowWrap: "anywhere" }}>
      {asset && (
        <div>
          <label>
            Platform{" "}
            <select value={asset?.name} onChange={change} style={{ maxWidth: "100%" }}>
              {assets.map((item) => (
                <option key={item.name} value={item.name}>{`${item.platform} — ${item.name}`}</option>
              ))}
            </select>
          </label>{" "}
          <a href={asset?.url} download={asset?.name}>Download {asset?.name}</a> ({asset?.size} bytes)
        </div>
      )}
      {checksum ? (
        <div className="release-checksum">
          SHA-256 <code>{checksum}</code>{" "}
          <button type="button" onClick={copy}>Copy checksum</button>{" "}
          <span role="status">{message}</span>
        </div>
      ) : (
        <p>No downloads available.</p>
      )}
    </div>
  );
}
