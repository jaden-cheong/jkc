import type { Product } from "@/content/types";
import { categoryLabel } from "@/lib/store";

// With an image (a book cover, say), the product sits on the tile like a flat
// lay. Without one, it's a plain tile with the style number, like a garment tag.
export function ProductArt({ product, large = false, hover = false }: { product: Product; large?: boolean; hover?: boolean }) {
  if (product.image) {
    return (
      <div className="relative flex aspect-[2/3] w-full items-center justify-center overflow-hidden bg-tile p-[14%] transition-colors duration-300 group-hover:bg-[#e2dfd6]">
        {/* Plain <img>: covers are hotlinked from Open Library, so there is
            nothing for Next's image optimizer to gain at build time. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image.src}
          alt={product.image.alt}
          loading={large ? "eager" : "lazy"}
          className="max-h-full w-auto shadow-[0_10px_30px_-12px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-translate-y-1"
        />
        <span className="eyebrow absolute top-4 left-4 text-muted">{categoryLabel(product.category)}</span>
        <span className="eyebrow absolute bottom-4 left-4">
          {product.collection.number} · {product.number}
        </span>
      </div>
    );
  }
  return (
    <div className="relative flex aspect-[2/3] w-full flex-col justify-between overflow-hidden bg-tile p-4 transition-colors duration-300 group-hover:bg-[#e2dfd6]">
      <span className="eyebrow text-muted">{categoryLabel(product.category)}</span>
      <span className={`font-mono font-light tracking-tight ${large ? "text-[8rem] sm:text-[12rem]" : "text-6xl sm:text-7xl"}`}>
        {product.number}
      </span>
      <span className="eyebrow">
        {product.collection.number} · {product.collection.name}
      </span>
      {hover && (
        // The "back of the tag": on hover, the tile flips to the one-line pitch.
        <div className="absolute inset-0 hidden flex-col justify-end bg-ink p-4 text-paper opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:flex">
          <span className="eyebrow mb-auto text-paper/60">{product.number}</span>
          <p className="text-base leading-snug">{product.summary}</p>
          <span className="eyebrow mt-4 text-paper/60">View piece →</span>
        </div>
      )}
    </div>
  );
}
