import { looks } from "@/lib/store";
import { ogSize, tagCard } from "@/lib/og";

export const alt = "Lookbook story";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return looks.map((l) => ({ slug: l.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const look = looks.find((l) => l.slug === slug);
  return tagCard({
    eyebrow: "Lookbook",
    title: look?.title ?? "Lookbook",
    price: look?.caption,
    footer: "JKC · Jaden Cheong",
  });
}
