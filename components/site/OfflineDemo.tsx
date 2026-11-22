"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Sale = { id: number; items: number; synced: boolean };

export default function OfflineDemo() {
  const [online, setOnline] = useState(false);
  const [sales, setSales] = useState<Sale[]>([{ id: 1, items: 3, synced: false }, { id: 2, items: 1, synced: false }]);
  const next = useRef(3);

  // When back online, sync the oldest queued sale every 600ms.
  useEffect(() => {
    if (!online) return;
    const timer = setInterval(() => setSales((s) => {
      const i = [...s].reverse().findIndex((x) => !x.synced);
      if (i < 0) return s;
      const idx = s.length - 1 - i;
      return s.map((x, j) => (j === idx ? { ...x, synced: true } : x));
    }), 600);
    return () => clearInterval(timer);
  }, [online]);

  const add = () => setSales((s) => [{ id: next.current, items: 1 + (next.current++ % 5), synced: online }, ...s].slice(0, 5));

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <button role="switch" aria-checked={online} onClick={() => setOnline((o) => !o)}
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 font-mono text-xs font-semibold transition-colors hover:border-acc">
          <span className={`h-2.5 w-2.5 rounded-full ${online ? "bg-acc" : "bg-acc2"}`} />{online ? "Online" : "Offline"}
        </button>
        <button onClick={add} className="rounded-full bg-acc px-4 py-2 font-mono text-xs font-semibold text-on transition-transform hover:-translate-y-0.5">+ Add sale</button>
      </div>
      <ul className="flex flex-col gap-2 font-mono text-xs" aria-live="polite">
        <AnimatePresence initial={false}>
          {sales.map((s) => (
            <motion.li key={s.id} layout initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="flex items-center justify-between rounded-xl bg-bg/60 px-3.5 py-3">
              <span>Sale #{s.id} · {s.items} {s.items === 1 ? "item" : "items"}</span>
              <span className={`rounded-full px-2.5 py-0.5 font-semibold ${s.synced ? "bg-acc/20 text-acc" : "bg-acc2/20 text-acc2"}`}>{s.synced ? "Synced" : "Queued"}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
