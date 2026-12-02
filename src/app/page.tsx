import Image from "next/image";
import Link from "next/link";
import { Grid } from "@/components/cards";
import { site } from "@/content/site";
import { getProduct } from "@/lib/store";
import type { Product } from "@/content/types";

// Swap the hero by pointing at another file in public/lookbook/.
const HERO = {
  src: "/lookbook/outside-3.webp",
  alt: "Walking a leaf-covered trail through yellow autumn woods",
};

const FEATURED = [
  "stamped",
  "empty-cart-recs",
  "bfcm-destination",
  "contextual-auth-test",
];

export default function Home() {
  const featured = FEATURED.map(getProduct).filter((p): p is Product =>
    Boolean(p),
  );
  return (
    <>
      {/* Full-bleed hero: a Lookbook photo fills the space, text sits on a dark fade for contrast. */}
      <section className="relative isolate flex min-h-[62vh] items-end overflow-hidden bg-ink text-paper sm:min-h-[68vh]">
        <Image
          src={HERO.src}
          alt={HERO.alt}
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[50%_60%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/30 to-black/0" />
        <div className="mx-auto grid w-full max-w-[1440px] items-end gap-8 px-4 py-12 sm:grid-cols-2 sm:px-8 sm:py-16">
          <div>
            <p className="eyebrow mb-6 text-paper/80">
              Collection 004 · Winter 2026
            </p>
            <h1 className="text-5xl leading-[0.95] font-medium tracking-tight sm:text-7xl">
              Each piece is a decision, built and shipped.
            </h1>
          </div>
          <div className="space-y-6 sm:justify-self-end sm:text-right">
            <p className="max-w-sm text-sm text-paper/85 sm:ml-auto">
              {site.owner}. {site.tagline} Growth, experimentation and
              zero-to-one products, merchandised as a store.
            </p>
            <Link
              href="/shop"
              className="eyebrow inline-block border border-paper px-6 py-3 hover:bg-paper hover:text-ink"
            >
              Shop the collection
            </Link>
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <section className="py-16">
          <div className="mb-8 flex items-baseline justify-between">
            <h2 className="eyebrow">Featured</h2>
            <Link href="/shop" className="eyebrow text-muted hover:text-ink">
              View all
            </Link>
          </div>
          <Grid items={featured} />
        </section>
      </div>
    </>
  );
}
