import type { Product } from "@/content/types";
import { categoryLabel } from "@/lib/store";

// Stand-in "flat lay" until real imagery exists: a plain tile with the style
// number, like a garment tag. Swapping in a photo later only touches this file.
export function ProductArt({ product, large = false }: { product: Product; large?: boolean }) {
  return (
    <div className="relative flex aspect-[2/3] w-full flex-col justify-between overflow-hidden bg-tile p-4 transition-colors duration-300 group-hover:bg-[#e2dfd6]">
      <span className="eyebrow text-muted">{categoryLabel(product.category)}</span>
      <span className={`font-mono font-light tracking-tight ${large ? "text-[8rem] sm:text-[12rem]" : "text-6xl sm:text-7xl"}`}>
        {product.number}
      </span>
      <span className="eyebrow">
        {product.collection.number} · {product.collection.name}
      </span>
    </div>
  );
}
