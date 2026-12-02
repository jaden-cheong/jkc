import type { Metadata } from "next";
import { Grid } from "@/components/cards";
import { looks } from "@/lib/store";

export const metadata: Metadata = { title: "Lookbook" };

export default function LookbookPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8">
      <h1 className="mb-2 text-3xl font-medium tracking-tight">Lookbook</h1>
      <p className="mb-10 max-w-md text-sm text-muted">Outfits, hobbies and places. The person behind the pieces.</p>
      {looks.length ? <Grid items={looks} /> : <p className="py-24 text-center text-sm text-muted">The first looks are being shot.</p>}
    </div>
  );
}
