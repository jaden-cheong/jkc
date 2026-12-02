import { products } from "@/content/products";
import { looks } from "@/content/looks";
import { CATEGORIES, type CategoryId, type Item, type Product } from "@/content/types";

export const FILTERS = [
  { id: "all", label: "All" },
  ...CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
  { id: "lookbook", label: "Lookbook" },
] as const;

export type FilterId = (typeof FILTERS)[number]["id"];

export function isFilterId(value: string | null): value is FilterId {
  return FILTERS.some((f) => f.id === value);
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelated(product: Product): Product[] {
  return product.pairsWith.map(getProduct).filter((p): p is Product => Boolean(p));
}

export function categoryLabel(id: CategoryId): string {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

const COLUMNS = 4;
const LOOK_SLOT = 2; // third tile of each row

// Under "All", products fill the grid and at most one look sits in each row,
// always in the same slot, so the page keeps reading as a store.
export function arrangeAll(): Item[] {
  const out: Item[] = [];
  const queue = [...looks];
  for (const product of products) {
    if (out.length % COLUMNS === LOOK_SLOT && queue.length) out.push(queue.shift()!);
    out.push(product);
  }
  return out;
}

export function itemsFor(filter: FilterId): Item[] {
  if (filter === "all") return arrangeAll();
  if (filter === "lookbook") return looks;
  return products.filter((p) => p.category === filter);
}

export { products, looks };
