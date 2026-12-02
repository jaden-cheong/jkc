"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FILTERS, isFilterId, itemsFor } from "@/lib/store";
import { Grid } from "./cards";

// Reads the filter from the URL (?category=knitwear) so a filtered view is a
// link you can send to someone.
export function ShopBrowser() {
  const param = useSearchParams().get("category");
  const active = isFilterId(param) ? param : "all";
  const items = itemsFor(active);

  return (
    <>
      <nav aria-label="Categories" className="eyebrow mb-8 flex flex-wrap gap-x-6 gap-y-2">
        {FILTERS.map((f) => (
          <Link
            key={f.id}
            href={f.id === "all" ? "/shop" : `/shop?category=${f.id}`}
            scroll={false}
            aria-current={f.id === active ? "page" : undefined}
            className={f.id === active ? "underline underline-offset-4" : "text-muted hover:text-ink"}
          >
            {f.label}
          </Link>
        ))}
      </nav>
      {items.length ? (
        <Grid items={items} />
      ) : (
        <p className="py-24 text-center text-sm text-muted">New pieces arriving soon.</p>
      )}
    </>
  );
}
