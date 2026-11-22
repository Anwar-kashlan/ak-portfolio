import type { Settings } from "@/lib/types";

export default function Contact({ s }: { s: Settings }) {
  const btn = "rounded-xl border border-line px-5 py-3 font-semibold transition-colors hover:border-acc";
  return (
    <section id="contact" aria-labelledby="contact-h" className="flex flex-col items-start gap-6 rounded-[2rem] border border-line bg-gradient-to-br from-acc/20 to-panel p-8 sm:p-14">
      <h2 id="contact-h" className="font-display text-4xl font-bold leading-tight sm:text-6xl">Let&apos;s build something reliable.</h2>
      <p className="max-w-lg text-lg text-muted">{s.openToWork ? "Open to software developer and frontend roles." : "Say hello any time."}</p>
      <div className="flex flex-wrap gap-3">
        {s.email && <a href={`mailto:${s.email}`} className="rounded-xl bg-acc px-5 py-3 font-semibold text-on">{s.email}</a>}
        {s.phone && <a href={`tel:${s.phone.replace(/\s/g, "")}`} className={btn}>{s.phone}</a>}
        {s.linkedin && <a href={s.linkedin} target="_blank" rel="noreferrer" className={btn}>LinkedIn</a>}
        {s.github && <a href={s.github} target="_blank" rel="noreferrer" className={btn}>GitHub</a>}
      </div>
    </section>
  );
}
