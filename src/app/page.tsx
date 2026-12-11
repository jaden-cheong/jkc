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
  "gmv-reboot",
  "scribeup-onboarding",
  "contextual-auth-test",
];

export default function Home() {
  const featured = FEATURED.map(getProduct).filter((p): p is Product =>
    Boolean(p),
  );
  return (
    <>
      {/* Full-bleed hero: a Lookbook photo fills the space, text sits on a dark fade for contrast. */}
      <section className="relative isolate flex min-h-[52vh] items-end overflow-hidden bg-ink text-paper sm:min-h-[46vh]">
        <Image
          src={HERO.src}
          alt={HERO.alt}
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[50%_60%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/30 to-black/0" />
        <div className="mx-auto grid w-full max-w-[1440px] items-end gap-8 px-4 py-10 sm:grid-cols-2 sm:px-8 sm:py-12">
          <div>
            <p className="eyebrow mb-6 text-paper/80">
              Collection 004 · Winter 2026
            </p>
            <h1 className="text-5xl leading-[0.95] font-medium tracking-tight sm:text-7xl">
              Every piece started as a problem.
            </h1>
          </div>
          <div className="space-y-6 sm:justify-self-end sm:text-right">
            <p className="max-w-sm text-sm text-paper/85 sm:ml-auto">
              <span className="font-medium text-paper">{site.owner}.</span>{" "}
              {site.role} I start from the user&apos;s problem, decide what&apos;s
              worth building, and test my way to what works, across AI products,
              marketplaces, fintech and a 0→1 app of my own.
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
      {/* How I work: three beliefs, each with the result that backs it up. */}
      <section aria-label="How I work" className="border-b border-line">
        <ul className="mx-auto grid max-w-[1440px] gap-6 px-4 py-6 sm:grid-cols-3 sm:px-8">
          {site.beliefs.map((b) => (
            <li key={b.text}>
              <Link href={b.href} className="group block">
                <p className="text-base font-medium leading-snug group-hover:underline">{b.text}</p>
                <p className="mt-1 font-mono text-xs text-muted">{b.receipt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <section className="py-12">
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
