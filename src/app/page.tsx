import Link from "next/link";
import { Grid } from "@/components/cards";
import { site } from "@/content/site";
import { getProduct } from "@/lib/store";
import type { Product } from "@/content/types";

const FEATURED = ["stamped", "empty-cart-recs", "bfcm-destination", "contextual-auth-test"];

export default function Home() {
  const featured = FEATURED.map(getProduct).filter((p): p is Product => Boolean(p));
  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
      <section className="grid min-h-[70vh] items-end gap-8 border-b border-line py-16 sm:grid-cols-2">
        <div>
          <p className="eyebrow mb-6 text-muted">Collection 004 · Winter 2026</p>
          <h1 className="text-5xl leading-[0.95] font-medium tracking-tight sm:text-7xl">
            Each piece is a decision, built and shipped.
          </h1>
        </div>
        <div className="space-y-6 sm:justify-self-end sm:text-right">
          <p className="max-w-sm text-sm text-muted sm:ml-auto">
            {site.owner}. {site.tagline} Growth, experimentation and zero-to-one products, merchandised as a store.
          </p>
          <Link href="/shop" className="eyebrow inline-block border border-ink px-6 py-3 hover:bg-ink hover:text-paper">
            Shop the collection
          </Link>
        </div>
      </section>
      <section className="py-16">
        <div className="mb-8 flex items-baseline justify-between">
          <h2 className="eyebrow">Featured</h2>
          <Link href="/shop" className="eyebrow text-muted hover:text-ink">View all</Link>
        </div>
        <Grid items={featured} />
      </section>
    </div>
  );
}
