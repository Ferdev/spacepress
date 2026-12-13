import type { CatalogProduct } from "../catalog";
import { channelRelease } from "../lib/server.spacepress";
import { DownloadPicker } from "./ui";

export async function Product({ product }: { product: CatalogProduct }) {
  const release = await channelRelease(product.id, product.channel);
  return (
    <section id={product.id}>
      <div className="product">
        <h2>{product.name}</h2>
        <p>{product.description}</p>
        {release && (
          <nav aria-label={product.name + " release details"}>
            <a href={release.manifest}>Manifest</a>
            <a href={release.checksums}>Checksums</a>
            <a href={release.feed}>Release feed</a>
          </nav>
        )}
      </div>
      {release ? (
        <div className="build">
          <p className="version">{release.version} · {product.channel}</p>
          <DownloadPicker assets={release.assets} />
        </div>
      ) : (
        <p className="empty">No {product.channel} release available.</p>
      )}
    </section>
  );
}
