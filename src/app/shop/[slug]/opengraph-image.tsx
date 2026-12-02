import { getProduct, products } from "@/lib/store";
import { ogSize, tagCard } from "@/lib/og";

export const alt = "Product tag";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug);
  if (!product) return tagCard({ eyebrow: "Shop", title: "JKC", footer: "Jaden Cheong" });
  const price = product.price.qualifier ? `${product.price.value} · ${product.price.qualifier}` : product.price.value;
  return tagCard({
    eyebrow: product.label,
    title: product.name,
    price,
    footer: `Style ${product.collection.number}-${product.number} · ${product.collection.name}`,
    number: product.number,
  });
}
