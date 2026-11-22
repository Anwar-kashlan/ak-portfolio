import type { Experience } from "@/lib/types";

const fmt = (d: string) => (d ? new Date(`${d}-01T00:00:00`).toLocaleDateString("en", { month: "short", year: "numeric" }) : "");

export default function Journey({ items }: { items: Experience[] }) {
  const sorted = [...items].sort((a, b) => (b.start || b.end).localeCompare(a.start || a.end));
  return (
    <section id="journey" aria-labelledby="journey-h" className="flex flex-wrap items-start gap-12">
      <div className="flex min-w-[280px] flex-1 flex-col gap-4">
        <h2 id="journey-h" className="font-display text-4xl font-bold leading-tight sm:text-5xl">A history that keeps extending.</h2>
        <p className="max-w-sm text-muted">Each role and milestone is one commit. Add the next one from the admin panel.</p>
      </div>
      <div className="min-w-[300px] flex-[1.4] overflow-x-auto rounded-2xl border border-line bg-code p-6 font-mono text-sm leading-8 text-[#E8E8EE]">
        <p><span className="text-acc">$</span> git log --oneline</p>
        <p className="text-acc2">* HEAD  next: your role or milestone here</p>
        {sorted.map((e) => (
          <p key={e.id} className="whitespace-nowrap"><span className="text-acc">*</span> {e.kind === "Education" ? "edu" : "feat"}: {e.role}, {e.company} <span className="text-[#6B7A90]">{fmt(e.start || e.end)}</span></p>
        ))}
      </div>
    </section>
  );
}
