export const access = "anyone";

export async function GET() {
  return {
    download: {
      filename: "guide.pdf",
      sha256: "0".repeat(64),
      size: 12,
      url: "https://origin.example.test/guide.pdf",
    },
  };
}
