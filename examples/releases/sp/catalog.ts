export type CatalogProduct = { id: string; name: string; description: string; channel: string };

// Customize this installation here. Product IDs must match the signed publications.
// The site uses its own origin for manifests and downloads.
export const catalog: { publisher: string; products: CatalogProduct[] } = {
  publisher: "Spacefast",
  products: [
    { id: "spacefast-cli", name: "Spacefast CLI", description: "Publish and manage Spaces from your terminal.", channel: "stable" },
    { id: "spacepress", name: "SpacePress", description: "Build WordPress apps in TypeScript.", channel: "stable" },
  ],
};
