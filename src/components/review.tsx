import type { Product } from "@/content/types";

export function Stars({ value, size = "text-base" }: { value: number; size?: string }) {
  return (
    <span className={`${size} tracking-[0.15em]`} aria-label={`${value} out of 5 stars`} role="img">
      <span className="text-ink">{"★".repeat(value)}</span>
      <span className="text-line">{"★".repeat(5 - value)}</span>
    </span>
  );
}

// "Customer reviews", written by the maker: a star rating for how well the
// project went, why, the lessons (the old Care label), and what Jaden would
// change.
export function ReviewBlock({ product }: { product: Product }) {
  const review = product.review;
  if (!review) return null;
  return (
    <section id="review" className="mt-24 scroll-mt-28">
      <h2 className="eyebrow mb-8">Reviews</h2>
      <div className="grid gap-10 border-t border-line pt-8 md:grid-cols-[16rem_1fr]">
        <div>
          <p className="text-5xl font-light">{review.stars}.0</p>
          <div className="mt-2"><Stars value={review.stars} size="text-xl" /></div>
          <p className="mt-3 text-sm text-muted">1 review · Jaden Cheong</p>
          <p className="eyebrow mt-1 text-muted">Verified builder</p>
        </div>
        <article className="max-w-2xl">
          <Stars value={review.stars} />
          <h3 className="mt-2 text-lg font-medium">{review.headline}</h3>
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
