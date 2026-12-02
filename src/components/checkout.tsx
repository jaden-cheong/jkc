"use client";

import Link from "next/link";
import { useState } from "react";
import { emptyBag, removeFrom, useBag } from "@/lib/bag";

type Ref = { slug: string; name: string };

function lookup(refs: Ref[], slug: string) {
  return refs.find((r) => r.slug === slug)?.name ?? slug;
}

function ResumeLine() {
  return (
    <div className="flex gap-4">
      <div className="flex aspect-[2/3] w-20 shrink-0 flex-col justify-between bg-tile p-2">
        <span className="eyebrow text-[0.55rem] text-muted">Paper</span>
        <span className="font-mono text-lg">CV</span>
      </div>
      <div className="flex-1">
        <p className="eyebrow text-muted">JKC</p>
        <p>The Résumé</p>
        <p className="text-sm text-muted">Made to order. Delivered by email, with a conversation.</p>
        <p className="mt-1 font-mono text-sm text-accent">Free · by request</p>
      </div>
    </div>
  );
}

export function BagView({ refs }: { refs: Ref[] }) {
  const bag = useBag();
  if (!bag.resume) {
    return (
      <div className="py-24 text-center">
        <p className="text-sm text-muted">Your bag is empty.</p>
        <Link href="/shop" className="eyebrow mt-6 inline-block border border-ink px-6 py-3 hover:bg-ink hover:text-paper">
          Continue shopping
        </Link>
      </div>
    );
  }
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_22rem]">
      <div className="border-t border-line pt-6">
        <ResumeLine />
        {bag.from.length > 0 && (
          <div className="mt-6">
            <p className="eyebrow mb-2 text-muted">Added from</p>
            <ul className="space-y-1 text-sm">
              {bag.from.map((slug) => (
                <li key={slug} className="flex items-center justify-between border-b border-line py-2">
                  <Link href={`/shop/${slug}`} className="hover:underline">{lookup(refs, slug)}</Link>
                  <button type="button" onClick={() => removeFrom(slug)} className="eyebrow text-muted hover:text-ink">Remove</button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <button type="button" onClick={emptyBag} className="eyebrow mt-6 text-muted hover:text-ink">Empty bag</button>
      </div>
      <aside className="h-fit border border-line p-6">
        <p className="eyebrow mb-4">Order summary</p>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between"><dt>Subtotal</dt><dd className="font-mono">$0.00</dd></div>
          <div className="flex justify-between"><dt>Shipping</dt><dd className="font-mono">By email</dd></div>
          <div className="flex justify-between border-t border-line pt-2"><dt>Total</dt><dd className="font-mono">$0.00</dd></div>
        </dl>
        <Link href="/checkout" className="eyebrow mt-6 block bg-ink py-3 text-center text-paper hover:opacity-90">Checkout</Link>
        <p className="mt-3 text-xs text-muted">No payment, no account. Checkout drafts an email for you to send.</p>
      </aside>
    </div>
  );
}

type Form = { name: string; company: string; role: string; note: string };

// Builds the pre-filled email, opens it, and empties the bag. Lives outside
// the component because it touches the browser (location, clock).
function placeOrder(form: Form, projects: string[], to: string) {
  const where = [form.role, form.company].filter(Boolean).join(" at ");
  const subject = where ? `Résumé request: ${where}` : "Résumé request from your portfolio";
  const lines = [
    "Hi Jaden,",
    "",
    `I came across your portfolio${form.company ? ` while hiring at ${form.company}` : ""} and would love a copy of your résumé and a chance to chat${form.role ? ` about a ${form.role} role` : ""}.`,
  ];
  if (projects.length) lines.push("", `I'd especially like to hear more about: ${projects.join(", ")}.`);
  if (form.note.trim()) lines.push("", form.note.trim());
  lines.push("", "Thanks,", form.name);
  const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  const order = `JKC-${String(Date.now()).slice(-6)}`;
  window.location.assign(href);
  emptyBag();
  return { order, href };
}

export function CheckoutView({ refs, emails }: { refs: Ref[]; emails: string[] }) {
  const bag = useBag();
  const [form, setForm] = useState<Form>({ name: "", company: "", role: "", note: "" });
  const [placed, setPlaced] = useState<{ order: string; href: string } | null>(null);

  if (placed) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <p className="eyebrow text-muted">Order {placed.order}</p>
        <h1 className="mt-2 text-3xl font-medium tracking-tight">Thank you. Your email is ready.</h1>
        <p className="mt-4 text-sm text-muted">
          Your mail app should have opened with a draft to {emails[0]}. Send it, and I&apos;ll reply with my résumé and a time to chat.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3">
          <a href={placed.href} className="eyebrow w-72 border border-ink bg-ink py-3 text-paper hover:bg-paper hover:text-ink">Open the email again</a>
          <p className="text-xs text-muted">Or write to {emails.join(" or ")} directly.</p>
          <Link href="/shop" className="eyebrow mt-4 text-muted hover:text-ink">Continue shopping</Link>
        </div>
      </div>
    );
  }

  if (!bag.resume) {
    return (
      <div className="py-24 text-center">
        <p className="text-sm text-muted">Your bag is empty, so there&apos;s nothing to check out.</p>
        <Link href="/shop" className="eyebrow mt-6 inline-block border border-ink px-6 py-3 hover:bg-ink hover:text-paper">Go to the shop</Link>
      </div>
    );
  }

  const projects = bag.from.map((s) => lookup(refs, s));
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  function place(e: React.FormEvent) {
    e.preventDefault();
    setPlaced(placeOrder(form, projects, emails[0]));
  }

  const field = "mt-1 w-full border border-line bg-white px-3 py-2 text-sm outline-none focus:border-ink";
  return (
    <form onSubmit={place} className="grid gap-12 lg:grid-cols-[1fr_22rem]">
      <div className="space-y-5">
        <p className="eyebrow">1 · Your details</p>
        <label className="block text-sm">Name<input className={field} value={form.name} onChange={set("name")} autoComplete="name" /></label>
        <label className="block text-sm">Company<input className={field} value={form.company} onChange={set("company")} autoComplete="organization" /></label>
        <label className="block text-sm">Role you&apos;re hiring for<input className={field} value={form.role} onChange={set("role")} placeholder="e.g. Product Manager, Growth" /></label>
        <p className="eyebrow pt-4">2 · Gift note (optional)</p>
        <label className="block text-sm">Anything you&apos;d like to talk about<textarea className={`${field} h-28`} value={form.note} onChange={set("note")} /></label>
      </div>
      <aside className="h-fit border border-line p-6">
        <p className="eyebrow mb-4">Your order</p>
        <ResumeLine />
        {projects.length > 0 && <p className="mt-4 text-sm text-muted">Asking about: {projects.join(", ")}</p>}
        <button type="submit" className="eyebrow mt-6 w-full bg-ink py-3 text-paper hover:opacity-90">Place order</button>
        <p className="mt-3 text-xs text-muted">Placing your order opens a pre-filled email to {emails[0]}. Nothing is sent until you press send.</p>
      </aside>
    </form>
  );
}
