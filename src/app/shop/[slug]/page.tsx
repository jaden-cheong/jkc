import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Grid, Price } from "@/components/cards";
import { ProductArt } from "@/components/product-art";
import { PrdDoc } from "@/components/prd";
import { ReviewBlock } from "@/components/review";
import { AddToBag } from "@/components/bag-ui";
import { site } from "@/content/site";
import { categoryLabel, getProduct, getRelated, products } from "@/lib/store";
import type { Product } from "@/content/types";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const product = getProduct((await props.params).slug);
  return product ? { title: product.name, description: product.summary } : {};
}

function Accordion({ title, children, open = false }: { title: string; children: React.ReactNode; open?: boolean }) {
  return (
    <details open={open} className="border-t border-line py-4">
      <summary className="eyebrow flex items-center justify-between">
        {title}
        <span className="chev text-base transition-transform">+</span>
      </summary>
      <div className="mt-4 space-y-3 text-sm leading-relaxed">{children}</div>
    </details>
  );
}

// The 30-second read: problem, what I did, result, and who/when, open at the top
// of the page so nobody has to click to get the story. The full spec sits below.
function AtAGlance({ product }: { product: Product }) {
  if (product.category === "reading") return null;
  const did = product.prd?.solution?.[0] ?? product.composition[0];
  const result = product.prd?.outcome?.[0] ?? product.composition[product.composition.length - 1];
  const rows = [
    { label: "Problem", text: product.summary },
    { label: "What I did", text: did },
    { label: "Result", text: result },
  ].filter((r) => r.text);
  const facts = product.sizing.filter((s) => s.label === "Team" || s.label === "Timeline");
  return (
    <section aria-label="At a glance" className="mt-6 border-t border-line pt-5">
      <h2 className="eyebrow mb-4">At a glance</h2>
      <dl className="space-y-3 text-sm leading-relaxed">
        {rows.map((r) => (
          <div key={r.label} className="grid grid-cols-[6.5rem_1fr] gap-3">
            <dt className="text-muted">{r.label}</dt>
            <dd>{r.text}</dd>
          </div>
        ))}
      </dl>
      {facts.length > 0 && (
        <p className="mt-4 text-xs text-muted">
          {facts.map((f) => f.value).join(" · ")}
        </p>
      )}
    </section>
  );
}

export default async function ProductPage(props: PageProps<"/shop/[slug]">) {
  const product = getProduct((await props.params).slug);
  if (!product) notFound();
  const related = getRelated(product);
  const ask = `mailto:${site.emails[0]}?subject=${encodeURIComponent(`About ${product.name}`)}`;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8">
      <nav className="eyebrow mb-6 text-muted">
        <Link href="/shop">Shop</Link> / <Link href={`/shop?category=${product.category}`}>{categoryLabel(product.category)}</Link>
      </nav>
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        {/* On phones the words come first: title, result and At a glance sit above the image. */}
        <div className="order-2 lg:order-1">
          <ProductArt product={product} large />
        </div>
        <div className="order-1 lg:order-2 lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow text-muted">{product.label}</p>
          <h1 className="mt-2 text-3xl font-medium tracking-tight">{product.name}</h1>
          <p className="mt-1 text-sm text-muted">{product.role}</p>
          {/* The call I made leads; the number follows as the receipt. */}
          {product.decision && <p className="mt-5 text-lg leading-snug">{product.decision}</p>}
          <div className="mt-3"><Price price={product.price} /></div>
          {product.category === "reading" && <p className="mt-6 text-sm leading-relaxed">{product.summary}</p>}
          <AtAGlance product={product} />
          {product.howIDecide && product.howIDecide.length > 0 && (
            <section aria-label="How I decided" className="mt-6 border-t border-line pt-5">
              <h2 className="eyebrow mb-3">How I decided</h2>
              <div className="space-y-2 text-sm leading-relaxed">
                {product.howIDecide.map((t) => <p key={t}>{t}</p>)}
              </div>
            </section>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <AddToBag from={product.slug} />
            <a href={ask} className="eyebrow border border-ink px-6 py-3 hover:bg-ink hover:text-paper">
              Ask me about this
            </a>
            {product.links?.map((l) => (
              <a key={l.href} href={l.href} className="eyebrow border border-ink px-6 py-3 hover:bg-ink hover:text-paper">
                {l.label}
              </a>
            ))}
          </div>

          {/* Sections with nothing in them yet (book notes, for now) stay hidden. */}
          <div className="mt-8 border-b border-line">
            {product.prd && (
              <a href="#spec" className="flex items-center justify-between border-t border-line py-4 eyebrow hover:text-accent">
                Read the full spec <span className="text-base">↓</span>
              </a>
            )}
            {!product.prd && product.details.length > 0 && (
              <Accordion title="Details" open>
                {product.details.map((t) => <p key={t}>{t}</p>)}
              </Accordion>
            )}
            {!product.prd && product.composition.length > 0 && (
              <Accordion title="Composition">
                {product.composition.map((t) => <p key={t}>{t}</p>)}
              </Accordion>
            )}
            {!product.prd && product.sizing.length > 0 && (
              <Accordion title="Sizing" open={product.details.length === 0}>
                <dl className="grid grid-cols-[7rem_1fr] gap-y-2">
                  {product.sizing.map((s) => (
                    <div key={s.label} className="contents">
                      <dt className="text-muted">{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </Accordion>
            )}
            {!product.review && product.care.length > 0 && (
              <Accordion title="Care">
                {product.care.map((t) => <p key={t}>{t}</p>)}
              </Accordion>
            )}
          </div>
        </div>
      </div>

      {product.chapters && product.chapters.length > 0 && (
        <section aria-label="Chapters" className="mt-24">
          <h2 className="eyebrow mb-8">{product.chaptersTitle ?? "The bets that won"}</h2>
          <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {product.chapters.map((c, i) => (
              <li key={c.title} className="border-t border-ink pt-4">
                <p className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-xl font-medium tracking-tight">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed">{c.problem}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.did}</p>
                <p className="mt-3 font-mono text-sm text-accent">{c.result}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      <PrdDoc product={product} />

      {product.gallery && product.gallery.length > 0 && (
        <section className="mt-24">
          <h2 className={`eyebrow ${product.galleryNote ? "mb-2" : "mb-8"}`}>{product.galleryTitle ?? "In use"}</h2>
          {product.galleryNote && <p className="mb-8 text-sm text-muted">{product.galleryNote}</p>}
          {product.galleryLayout === "grid" ? (
            <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2">
              {product.gallery.map((shot) => (
                <li key={shot.src}>
                  <div className="border border-line bg-white">
                    <Image src={shot.src} alt={shot.alt} width={1600} height={940} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto w-full" />
                  </div>
                  {shot.caption && <p className="mt-3 text-sm text-muted">{shot.caption}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <ul className="flex snap-x items-start gap-6 overflow-x-auto pb-4">
              {product.gallery.map((shot) => (
                <li key={shot.src} className="w-[70vw] shrink-0 snap-start sm:w-[300px]">
                  <div className="relative aspect-[3/4] bg-tile">
                    <Image src={shot.src} alt={shot.alt} fill sizes="300px" className="object-contain p-6 drop-shadow-[0_10px_18px_rgba(0,0,0,0.18)]" />
                  </div>
                  {shot.caption && <p className="mt-3 text-sm text-muted">{shot.caption}</p>}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <ReviewBlock product={product} />

      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="eyebrow mb-8">Pairs well with</h2>
          <Grid items={related} />
        </section>
      )}
    </div>
  );
}
