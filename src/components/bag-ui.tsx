"use client";

import Link from "next/link";
import { useState } from "react";
import { addResume, useBag } from "@/lib/bag";

export function BagLink() {
  const bag = useBag();
  return (
    <Link href="/bag" className="hover:underline underline-offset-4">
      Bag{bag.resume ? " (1)" : ""}
    </Link>
  );
}

export function AddToBag({ from, className = "" }: { from?: string; className?: string }) {
  const bag = useBag();
  const [justAdded, setJustAdded] = useState(false);
  const added = bag.resume && (!from || bag.from.includes(from));
  if (added || justAdded) {
    return (
      <Link href="/bag" className={`eyebrow border border-ink bg-paper px-6 py-3 text-center hover:bg-ink hover:text-paper ${className}`}>
        In your bag · View bag →
      </Link>
    );
  }
  return (
    <button
      type="button"
      onClick={() => {
        addResume(from);
        setJustAdded(true);
      }}
      className={`eyebrow border border-ink bg-ink px-6 py-3 text-paper hover:bg-paper hover:text-ink ${className}`}
    >
      Add résumé to bag
    </button>
  );
}
