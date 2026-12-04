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

// Under "All", the work comes first (projects, then books) and the Lookbook
// follows, so a reviewer scanning the grid meets the projects before the photos.
export function arrangeAll(): Item[] {
  return [...products, ...looks];
}

export function itemsFor(filter: FilterId): Item[] {
  if (filter === "all") return arrangeAll();
  if (filter === "lookbook") return looks;
  return products.filter((p) => p.category === filter);
}

export { products, looks };
