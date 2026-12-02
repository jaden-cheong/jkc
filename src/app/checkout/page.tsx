import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout";
import { site } from "@/content/site";
import { products } from "@/lib/store";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  const refs = products.map((p) => ({ slug: p.slug, name: p.name }));
  return (
    <div className="mx-auto max-w-[1100px] px-4 py-12 sm:px-8">
      <h1 className="mb-8 text-3xl font-medium tracking-tight">Checkout</h1>
      <CheckoutView refs={refs} emails={site.emails} />
    </div>
  );
}
