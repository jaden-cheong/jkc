import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Grid } from "@/components/cards";
import type { Product } from "@/content/types";
import { getProduct, looks } from "@/lib/store";

export function generateStaticParams() {
  // A placeholder keeps the route valid while there are no looks yet.
  return looks.length ? looks.map((l) => ({ slug: l.slug })) : [{ slug: "_" }];
}

export async function generateMetadata(props: PageProps<"/lookbook/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const look = looks.find((l) => l.slug === slug);
  return look ? { title: look.title, description: look.caption } : {};
}

export default async function LookPage(props: PageProps<"/lookbook/[slug]">) {
  const { slug } = await props.params;
  const look = looks.find((l) => l.slug === slug);
  if (!look) notFound();
  const related = look.pairsWith.map(getProduct).filter((p): p is Product => Boolean(p));

  return (
    <article className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="relative aspect-[2/3] bg-ink">
          {look.image && <Image src={look.image.src} alt={look.image.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />}
        </div>
        <div>
          <p className="eyebrow text-muted">Lookbook</p>
          <h1 className="mt-2 text-3xl font-medium tracking-tight">{look.title}</h1>
          <div className="mt-6 space-y-3 text-sm leading-relaxed">{look.body.map((t) => <p key={t}>{t}</p>)}</div>
        </div>
      </div>
      {look.gallery && look.gallery.length > 0 && (
        <section className="mt-16 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {look.gallery.map((photo) => (
            <figure key={photo.src} className="mb-6 break-inside-avoid">
              <Image src={photo.src} alt={photo.alt} width={1600} height={1600} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
            </figure>
          ))}
        </section>
      )}
      {related.length > 0 && (
        <section className="mt-24">
          <h2 className="eyebrow mb-8">Pairs well with</h2>
          <Grid items={related} />
        </section>
      )}
    </article>
  );
}
