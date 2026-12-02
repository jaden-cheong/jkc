import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-10 text-sm sm:grid-cols-3 sm:px-8">
        <div>
          <p className="eyebrow mb-3 text-muted">Client services</p>
          <ul className="space-y-1">
            <li><Link href="/appointments">Book an appointment</Link></li>
            {site.emails.map((email) => (
              <li key={email}><a href={`mailto:${email}`}>{email}</a></li>
            ))}
            <li><a href={site.linkedin}>LinkedIn</a></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-3 text-muted">Company</p>
          <ul className="space-y-1">
            <li><Link href="/about">About</Link></li>
            <li><a href="https://github.com/jaden-cheong/jkc">Source code</a></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-3 text-muted">Shipping</p>
          <p>Ships worldwide. Remote-friendly, based in New York.</p>
        </div>
      </div>
      <p className="eyebrow mx-auto max-w-[1440px] px-4 pb-8 text-muted sm:px-8">
        © 2026 {site.label} · {site.owner}
      </p>
    </footer>
  );
}
