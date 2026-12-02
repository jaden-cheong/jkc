import type { Metadata } from "next";
import { BagView } from "@/components/checkout";
import { products } from "@/lib/store";

export const metadata: Metadata = { title: "Bag" };

export default function BagPage() {
  const refs = products.map((p) => ({ slug: p.slug, name: p.name }));
  return (
    <div className="mx-auto max-w-[1100px] px-4 py-12 sm:px-8">
      <h1 className="mb-8 text-3xl font-medium tracking-tight">Bag</h1>
      <BagView refs={refs} />
    </div>
  );
}
