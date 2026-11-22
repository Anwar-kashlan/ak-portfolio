"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import type { Project } from "@/lib/types";
import { hasCaseStudy, projectSlug, slugify } from "@/lib/slug";

export default function Work({ projects }: { projects: Project[] }) {
  const kinds = ["All", ...Array.from(new Set(projects.map((p) => p.kind).filter(Boolean)))];
  const [kind, setKind] = useState("All");
  const list = kind === "All" ? projects : projects.filter((p) => p.kind === kind);
  return (
    <section id="work" aria-labelledby="work-h" className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <h2 id="work-h" className="font-display text-4xl font-bold leading-tight sm:text-5xl">Every project, one list.</h2>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {kinds.map((k) => (
            <button key={k} onClick={() => setKind(k)} aria-pressed={kind === k}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${kind === k ? "border-acc bg-acc text-on" : "border-line hover:border-acc"}`}>{k}</button>
          ))}
        </div>
      </div>
      <ul>
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p) => (
            <motion.li key={p.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} whileHover={{ x: 6 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line px-1 py-6">
              <span className="min-w-[220px] flex-1 font-mono text-xl font-semibold">
                {hasCaseStudy(p) ? <Link href={`/work/${projectSlug(p)}`} className="underline decoration-acc/40 underline-offset-4 transition-colors hover:text-acc hover:decoration-acc">{slugify(p.title)}.ts</Link> : <>{slugify(p.title)}.ts</>}
                {hasCaseStudy(p) && <span className="ml-2 font-sans text-xs font-normal text-acc">case study</span>}
              </span>
              <span className="min-w-[220px] flex-[2] text-sm leading-relaxed text-muted">{p.summary}</span>
              <span className="flex flex-wrap gap-2">{p.tags.split(",").map((x) => x.trim()).filter(Boolean).map((x) => <span key={x} className="rounded-full border border-line px-3 py-1 text-xs">{x}</span>)}</span>
              <span className="w-12 font-mono text-xs text-muted">{p.year}</span>
              {p.link ? <a href={p.link} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`} className="text-xl text-acc">↗</a> : <span className="w-4" />}
            </motion.li>
          ))}
        </AnimatePresence>
        <li className="mt-4 rounded-2xl border border-dashed border-acc/60 py-5 text-center font-mono text-sm text-acc">+ new-project.ts</li>
      </ul>
    </section>
  );
}
