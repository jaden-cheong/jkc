import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "About" };

// Draft copy adapted from Jaden's Professional Identity and Product Philosophy.
const CARE_LABEL = [
  ["Find the real problem", "The problem presented is often a symptom. Start with what the system optimizes for."],
  ["Map before narrowing", "Understand the whole journey before picking the spot to fix."],
  ["Earn complexity", "Ship the smallest V0 that still tests the idea. Polish follows evidence."],
  ["Name the tradeoff", "Say what we're optimizing and what we're willing to put at risk."],
  ["Keep the losses", "A failed test with clear assumptions is still a result."],
];

const EXPERIENCE = [
  ["Deloitte", "Product Manager", "2026 –"],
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
          My work spans consumer growth at Udemy, fintech at ScribeUp, AI diligence at Mucker Capital, economic strategy at PwC, and a product I build myself. The pattern is the same everywhere: understand the system, find the leverage point, make the decision legible, and move from ambiguity to evidence.
        </p>
        <p className="mt-4 max-w-prose text-sm leading-relaxed">
          This site is a product too, built with AI and designed after the stores I like.
        </p>
      </section>
      <section className="space-y-12">
        <div>
          <h2 className="eyebrow mb-4">Care label</h2>
          <dl className="divide-y divide-line border-y border-line text-sm">
            {CARE_LABEL.map(([k, v]) => (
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
