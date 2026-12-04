import Link from "next/link";
import { site } from "@/content/site";
import { BagLink } from "./bag-ui";

const NAV: { href: string; label: string; wide?: boolean }[] = [
  { href: "/shop", label: "Shop" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/about", label: "About" },
  { href: "/appointments", label: "Appointments", wide: true },
];

export function Header() {
  return (
    <header className="sticky top-0 z-10 bg-paper/95 backdrop-blur">
      <div className="eyebrow bg-ink py-2 text-center text-paper">{site.announcement}</div>
      <div className="mx-auto flex max-w-[1440px] items-center gap-6 border-b border-line px-4 py-4 sm:gap-12 sm:px-8">
        <Link href="/" className="text-lg font-semibold tracking-[0.3em]">
          {site.label}
        </Link>
        {/* Section links sit on the left beside the wordmark; Bag stays on the far right, where carts usually live. */}
        <nav className="eyebrow flex gap-3 sm:gap-8">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={`hover:underline underline-offset-4 ${n.wide ? "hidden sm:inline" : ""}`}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="eyebrow ml-auto flex gap-6">
          {site.resumeUrl && (
            <a href={site.resumeUrl} className="hover:underline underline-offset-4">
              Résumé
            </a>
          )}
          <BagLink />
        </div>
      </div>
    </header>
  );
}
