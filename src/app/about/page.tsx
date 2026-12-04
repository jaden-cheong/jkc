import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "About" };

// Jaden's product approach, in the words a PM team would use.
const HOW_I_WORK = [
  ["Start with the user's problem", "A feature request is often a symptom. I find who is stuck, where, and why before talking about solutions."],
  ["See the whole journey", "Map the end-to-end experience and the business behind it before choosing where to act."],
  ["Ship the smallest real test", "A V0 that answers the question beats a polished guess. Scope and polish follow evidence."],
  ["Make trade-offs explicit", "Say what we're optimizing for and what we're putting at risk, so the team can decide quickly."],
  ["Define success up front", "Agree on the metric and how we'll measure it before we build, so the result speaks for itself."],
  ["Learn from what didn't work", "A failed test with clear assumptions still moves the product forward."],
];

const EXPERIENCE = [
  ["Deloitte", "AI Product Manager", "2026 –"],
  ["Stamped", "Founder, PM and builder", "2026 –"],
  ["Udemy", "Associate Product Manager", "2025 – 26"],
  ["ScribeUp", "Product Manager Intern", "2025"],
  ["Mucker Capital", "Venture Investor Analyst Intern", "2025"],
  ["PwC", "Economics and Policy Intern", "2024"],
];

const EDUCATION = [
  ["Boston University", "BA Computer Science and Economics, Minor in Business Administration", "2022 – 26"],
];

function Timeline({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <div>
      <h2 className="eyebrow mb-4">{title}</h2>
      <dl className="divide-y divide-line border-y border-line text-sm">
        {rows.map(([org, role, when]) => (
          <div key={org} className="grid grid-cols-[1fr_auto] gap-1 py-3 sm:grid-cols-[12rem_1fr_auto]">
            <dt className="font-medium">{org}</dt>
            <dd className="hidden text-muted sm:block">{role}</dd>
            <dd className="font-mono text-xs text-muted">{when}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto grid max-w-[1440px] gap-16 px-4 py-12 sm:px-8 lg:grid-cols-2">
      <section>
        <p className="eyebrow mb-4 text-muted">About the house</p>
        <h1 className="text-3xl leading-tight font-medium tracking-tight sm:text-4xl">
          {site.label} is the portfolio of {site.owner}, a product manager in New York who turns ambiguous problems into structured, testable bets.
        </h1>
        <p className="mt-6 max-w-prose text-sm leading-relaxed">
          I&apos;m early in my product career, and my experience is deliberately broad: AI products at Deloitte, a consumer marketplace at Udemy, fintech at ScribeUp, AI diligence at Mucker Capital, economic strategy at PwC, and a product I built myself. The approach carries across all of them: understand the user and the system, find the leverage point, make the decision clear, and move from ambiguity to evidence.
        </p>
        <p className="mt-4 max-w-prose text-sm leading-relaxed">
          This site is a product too, built with AI and designed after the stores I like.
        </p>
      </section>
      <section className="space-y-12">
        <div>
          <h2 className="eyebrow mb-4">How I work</h2>
          <dl className="divide-y divide-line border-y border-line text-sm">
            {HOW_I_WORK.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]">
                <dt className="font-medium">{k}</dt>
                <dd className="text-muted">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Timeline title="Experience" rows={EXPERIENCE} />
        <Timeline title="Education" rows={EDUCATION} />
      </section>
    </div>
  );
}
