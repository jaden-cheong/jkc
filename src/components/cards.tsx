import Image from "next/image";
import Link from "next/link";
import type { Item, Look, Product } from "@/content/types";
import { ProductArt } from "./product-art";
import { Stars } from "./review";

export function Price({ price }: { price: Product["price"] }) {
  return (
    <p className="font-mono text-sm text-accent">
      {price.value}
      {price.qualifier && <span className="text-muted"> · {price.qualifier}</span>}
    </p>
  );
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      <ProductArt product={product} hover />
      <div className="mt-3 space-y-1">
        <p className="eyebrow text-muted">{product.label}</p>
        <p className="text-sm">{product.name}</p>
        <Price price={product.price} />
        {product.review && <Stars value={product.review.stars} size="text-xs" />}
      </div>
    </Link>
  );
}

export function LookCard({ look }: { look: Look }) {
  return (
    <Link href={`/lookbook/${look.slug}`} className="group block">
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-ink">
        {look.image && (
          <Image src={look.image.src} alt={look.image.alt} fill sizes="(min-width: 640px) 25vw, 50vw" className="object-cover" />
        )}
        {/* Hover swap, like a store's second product shot: the next photo in the story. */}
        {look.gallery?.[0] && (
          <Image src={look.gallery[0].src} alt="" fill sizes="(min-width: 640px) 25vw, 50vw" className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        )}
      </div>
      <div className="mt-3 space-y-1">
        <p className="eyebrow text-muted">Lookbook</p>
        <p className="text-sm">{look.title}</p>
        <p className="text-sm text-muted">{look.caption}</p>
      </div>
    </Link>
  );
}

export function Grid({ items }: { items: Item[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-4 sm:gap-x-6">
      {items.map((item) => (
        <li key={`${item.kind}-${item.slug}`}>
          {item.kind === "product" ? <ProductCard product={item} /> : <LookCard look={item} />}
        </li>
      ))}
    </ul>
  );
}
