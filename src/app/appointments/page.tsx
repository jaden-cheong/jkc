import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Appointments" };

export default function AppointmentsPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-8">
      <p className="eyebrow mb-4 text-muted">Appointments</p>
      <h1 className="text-3xl font-medium tracking-tight">Private viewings by request.</h1>
      <p className="mt-4 text-sm text-muted">
        Hiring for a product role, or want the long version of a project? I&apos;m happy to walk through any of it.
      </p>
      <div className="mt-8 flex flex-col items-center gap-3">
        {site.emails.map((email) => (
          <a key={email} href={`mailto:${email}`} className="w-72 border border-ink bg-ink py-3 font-mono text-xs text-paper hover:bg-paper hover:text-ink">
            {email}
          </a>
        ))}
        <a href={site.linkedin} className="eyebrow w-64 border border-ink py-3 hover:bg-ink hover:text-paper">
          LinkedIn
        </a>
      </div>
    </div>
  );
}
