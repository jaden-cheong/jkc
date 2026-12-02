import type { Metadata } from "next";
import { Suspense } from "react";
import { Grid } from "@/components/cards";
import { ShopBrowser } from "@/components/shop-browser";
import { itemsFor } from "@/lib/store";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8">
      <h1 className="mb-6 text-3xl font-medium tracking-tight">Shop</h1>
      {/* The fallback is the full "All" grid, so the page is useful before JavaScript loads. */}
      <Suspense fallback={<Grid items={itemsFor("all")} />}>
        <ShopBrowser />
      </Suspense>
    </div>
  );
}
