"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

export type Cmd = {
  id: string;
  label: string;
  hint: string;
  href: string;
  group: "Sections" | "Projects" | "Skills" | "Links";
};
const order: Cmd["group"][] = ["Sections", "Projects", "Skills", "Links"];

export default function CommandPalette({ cmds }: { cmds: Cmd[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);

  const flat = useMemo(() => {
    const m = cmds.filter((c) =>
      `${c.label} ${c.hint}`.toLowerCase().includes(q.trim().toLowerCase()),
    );
    return order.flatMap((g) => m.filter((c) => c.group === g));
  }, [cmds, q]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => {
          if (!o) {
            setQ("");
            setI(0);
          }
          return !o;
        });
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);
  useEffect(() => {
    if (open && flat[i])
      document
        .getElementById(`cmd-${flat[i].id}`)
        ?.scrollIntoView({ block: "nearest" });
  }, [i, open, flat]);

  const run = (c?: Cmd) => {
    if (!c) return;
    setOpen(false);
    if (c.href.startsWith("/")) router.push(c.href);
    else if (c.href.startsWith("mailto:") || c.href.startsWith("tel:"))
      window.location.href = c.href;
    else window.open(c.href, "_blank", "noreferrer");
  };
  const kbd =
    "rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted";

  return (
    <>
      <button
        onClick={() => {
          setQ("");
          setI(0);
          setOpen(true);
        }}
        aria-label="Search"
        className="inline-flex h-9 items-center gap-2.5 rounded-full border border-line px-3.5 text-sm text-muted transition-colors hover:border-acc hover:text-ink"
      >
        <svg
          aria-hidden
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="hidden sm:inline">Search</span>
        <kbd className={`${kbd} hidden sm:inline`}>Ctrl K</kbd>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Search"
              initial={{ y: -10, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: -6, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[70vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-line bg-panel text-ink shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-line px-4">
                <svg
                  aria-hidden
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="shrink-0 text-muted"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-3.5-3.5" />
                </svg>
                <input
                  autoFocus
                  value={q}
                  onChange={(e) => {
                    setQ(e.target.value);
                    setI(0);
                  }}
                  placeholder="Search projects, skills, links..."
                  aria-label="Search"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="cmd-list"
                  aria-activedescendant={
                    flat[i] ? `cmd-${flat[i].id}` : undefined
                  }
                  className="w-full bg-transparent focus-visible:outline-0 outline-0 py-4 text-base outline-none placeholder:text-muted"
                  onKeyDown={(e) => {
                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setI((n) => Math.min(n + 1, flat.length - 1));
                    }
                    if (e.key === "ArrowUp") {
                      e.preventDefault();
                      setI((n) => Math.max(n - 1, 0));
                    }
                    if (e.key === "Enter") run(flat[i]);
                  }}
                />
                <kbd className={kbd}>Esc</kbd>
              </div>
              <div
                id="cmd-list"
                role="listbox"
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2"
              >
                {flat.length === 0 && (
                  <p className="px-3 py-10 text-center text-sm text-muted">
                    Nothing matches &ldquo;{q}&rdquo;
                  </p>
                )}
                {order.map((g) => {
                  const rows = flat.filter((c) => c.group === g);
                  if (!rows.length) return null;
                  return (
                    <div key={g} className="mb-1">
                      <p className="px-3 pb-1 pt-3 text-xs font-medium text-muted">
                        {g}
                      </p>
                      {rows.map((c) => {
                        const active = flat[i]?.id === c.id;
                        return (
                          <div
                            key={c.id}
                            id={`cmd-${c.id}`}
                            role="option"
                            aria-selected={active}
                            onMouseMove={() => setI(flat.indexOf(c))}
                            onClick={() => run(c)}
                            className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg  px-3 py-2.5 text-sm`}
                          >
                            <span className="truncate font-medium">
                              {c.label}
                            </span>
                            <span className="shrink-0 truncate text-xs text-muted">
                              {c.hint}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 text-xs text-muted">
                <span className="flex items-center gap-1.5">
                  <kbd className={kbd}>↑↓</kbd>navigate
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className={kbd}>↵</kbd>open
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className={kbd}>Esc</kbd>close
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
