import { catalog } from "../catalog";
import { Product } from "../components/Product";

export default function Downloads() {
  return (
    <main>
      <header>
        <p className="publisher">{catalog.publisher}</p>
        <h1>Downloads</h1>
      </header>
      {catalog.products.map((product) => <Product key={product.id} product={product} />)}
      <footer>
        <h2>Verify a download</h2>
        <p>Compare the file’s SHA-256 with the checksum shown for your platform before installing.</p>
      </footer>
    </main>
  );
}
