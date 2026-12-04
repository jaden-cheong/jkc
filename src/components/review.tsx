import type { Product } from "@/content/types";

// The retro: Jaden's own look back at a project. What went well and why, what it
// taught, and what Jaden would change. (Star ratings were dropped: self-awarded
// stars read as a gimmick to senior reviewers; the reasoning is what they want.)
export function ReviewBlock({ product }: { product: Product }) {
  const review = product.review;
  if (!review) return null;
  return (
    <section id="review" className="mt-24 scroll-mt-28">
      <h2 className="eyebrow mb-8">Retro</h2>
      <div className="border-t border-line pt-8">
        <article className="max-w-2xl">
          <h3 className="text-lg font-medium">{review.headline}</h3>
          <div className="mt-3 space-y-3 text-sm leading-relaxed">{review.body.map((t) => <p key={t}>{t}</p>)}</div>
          {product.care.length > 0 && (
            <div className="mt-6">
              <p className="eyebrow mb-2 text-muted">What it taught me</p>
              <ul className="list-disc space-y-1 pl-5 text-sm">{product.care.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          )}
          {review.differently && review.differently.length > 0 && (
            <div className="mt-6">
              <p className="eyebrow mb-2 text-muted">What I&apos;d do differently</p>
              <ul className="list-disc space-y-1 pl-5 text-sm">{review.differently.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
