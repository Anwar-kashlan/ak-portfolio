"use client";
import Image from "next/image";
import { motion } from "motion/react";
import type { Project, Settings } from "@/lib/types";

const word = { hidden: { y: "110%" }, show: { y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } } };

export default function Hero({ s, featured }: { s: Settings; featured?: Project }) {
  const main = s.headlineMain.split(" "), accent = s.headlineAccent.split(" ");
  const stack = (featured?.tags ?? "").split(",").map((x) => x.trim()).filter(Boolean);
  const code = [
    <><span className="text-acc2">export const</span> project = {"{"}</>,
    <>&nbsp;&nbsp;name: <span className="text-acc">&apos;{featured?.title}&apos;</span>,</>,
    <>&nbsp;&nbsp;type: <span className="text-acc">&apos;{featured?.kind}&apos;</span>,</>,
    <>&nbsp;&nbsp;stack: [{stack.map((x, i) => <span key={x}><span className="text-acc">&apos;{x}&apos;</span>{i < stack.length - 1 ? ", " : ""}</span>)}],</>,
    <>&nbsp;&nbsp;featured: <span className="text-acc2">true</span>,</>,
    <>{"};"}</>,
  ];
  return (
    <header id="top" className="flex flex-wrap items-center justify-between gap-14">
      <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="font-mono text-sm text-acc">$ whoami</motion.span>
        <motion.h1 initial="hidden" animate="show" transition={{ staggerChildren: 0.07, delayChildren: 0.15 }}
          className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
          {main.map((w, i) => <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom"><motion.span className="inline-block" variants={word}>{w}</motion.span></span>)}
          {accent.map((w, i) => <span key={`a${i}`} className="mr-[0.25em] inline-block overflow-hidden align-bottom text-acc"><motion.span className="inline-block" variants={word}>{w}</motion.span></span>)}
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="max-w-xl text-lg leading-relaxed text-muted">
          <span className="font-semibold text-ink">{s.name}</span>, {s.role.toLowerCase()}. {s.intro}
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="flex flex-wrap gap-3">
          <a href="#work" className="rounded-xl bg-acc px-6 py-3.5 font-semibold text-on transition-transform hover:-translate-y-0.5">Explore the work</a>
          {s.cvUrl && <a href={s.cvUrl} className="rounded-xl border border-line px-6 py-3.5 font-semibold transition-colors hover:border-acc">Download CV</a>}
        </motion.div>
      </div>
      <div className="relative min-w-0 max-w-[500px] flex-[1_1_380px] pt-12">
        <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", delay: 0.5 }}
          className="absolute right-5 top-0 z-10 h-28 w-28 overflow-hidden rounded-full border-2 border-acc bg-panel">
          {s.avatar ? <Image src={s.avatar} alt={s.name} width={112} height={112} priority className="h-full w-full object-cover" />
            : <span className="flex h-full items-center justify-center font-display text-3xl font-bold text-acc">{s.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}</span>}
        </motion.div>
        <div className="overflow-hidden rounded-2xl border border-line bg-code font-mono text-sm text-[#E8E8EE]">
          <div className="flex items-center gap-1.5 bg-white/5 px-4 py-3"><i className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" /><i className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" /><i className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" /><span className="ml-2 text-xs text-[#9AA7BC]">project.ts</span></div>
          <div className="px-5 py-5 leading-7">
            {code.map((line, i) => <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 + i * 0.12 }}>{line}</motion.div>)}
          </div>
        </div>
      </div>
    </header>
  );
}
