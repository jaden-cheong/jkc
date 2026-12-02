import type { Product } from "@/content/types";

// The product page's "spec": a short PRD laid out like a document. Sections
// only render when they have content.

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-line py-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
      <h3 className="eyebrow pt-1">
        <span className="mr-3 font-mono text-muted">{String(n).padStart(2, "0")}</span>
        {title}
      </h3>
      <div className="space-y-3 text-sm leading-relaxed">{children}</div>
    </section>
  );
}

const STATUS_TONE: Record<string, string> = {
  Live: "border-ink",
  Shipped: "border-ink",
  "In progress": "border-muted text-muted",
  "Rolled back": "border-accent text-accent",
};

export function PrdDoc({ product }: { product: Product }) {
  const prd = product.prd;
  if (!prd) return null;

  const sections: { title: string; body: React.ReactNode }[] = [];
  sections.push({ title: "Problem", body: prd.problem.map((t) => <p key={t}>{t}</p>) });
  if (prd.hypothesis) sections.push({ title: "Hypothesis", body: <p>{prd.hypothesis}</p> });
  if (prd.users?.length) sections.push({ title: "Users", body: <ul className="list-disc space-y-2 pl-5">{prd.users.map((t) => <li key={t}>{t}</li>)}</ul> });
  if (prd.goals?.length)
    sections.push({
      title: "Goals and metrics",
      body: (
        <table className="w-full text-left">
          <thead>
            <tr className="text-muted">
              <th className="pb-2 font-normal">Goal</th>
              <th className="pb-2 font-normal">How we&apos;d know</th>
            </tr>
          </thead>
          <tbody>
            {prd.goals.map((g) => (
              <tr key={g.goal} className="border-t border-line align-top">
                <td className="py-2 pr-4">{g.goal}</td>
                <td className="py-2 font-mono text-xs">{g.metric ?? "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ),
    });
  if (prd.solution?.length) sections.push({ title: "Solution", body: prd.solution.map((t) => <p key={t}>{t}</p>) });
  if (prd.alternatives?.length)
    sections.push({
      title: "Alternatives considered",
      body: (
        <ul className="space-y-3">
          {prd.alternatives.map((a) => (
            <li key={a.option}>
              <p>{a.option}</p>
              <p className="text-muted">{a.verdict}</p>
            </li>
          ))}
        </ul>
      ),
    });
  if (prd.risks?.length) sections.push({ title: "Risks and constraints", body: <ul className="list-disc space-y-2 pl-5">{prd.risks.map((t) => <li key={t}>{t}</li>)}</ul> });
  if (prd.outcome?.length) sections.push({ title: "Outcome", body: prd.outcome.map((t) => <p key={t}>{t}</p>) });
  if (prd.next?.length) sections.push({ title: "What's next", body: <ul className="list-disc space-y-2 pl-5">{prd.next.map((t) => <li key={t}>{t}</li>)}</ul> });

  const meta = [{ label: "Owner", value: "Jaden Cheong" }, ...product.sizing];

  return (
    <article id="spec" className="mt-24 scroll-mt-28 border border-ink bg-white/40 p-6 sm:p-10">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-muted">Product spec · {product.label}</p>
          <h2 className="mt-2 text-2xl font-medium tracking-tight">{product.name}</h2>
        </div>
        <span className={`eyebrow border px-3 py-1 ${STATUS_TONE[prd.status]}`}>{prd.status}</span>
      </header>
      <dl className="mt-6 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
        {meta.map((m) => (
          <div key={m.label} className="flex gap-3">
            <dt className="w-20 shrink-0 text-muted">{m.label}</dt>
            <dd>{m.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8">
        {sections.map((s, i) => (
          <Section key={s.title} n={i + 1} title={s.title}>
            {s.body}
          </Section>
        ))}
      </div>
    </article>
  );
}
