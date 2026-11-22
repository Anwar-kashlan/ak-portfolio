"use client";
import { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";

type Props = { open: boolean; title: string; body: string; confirmLabel: string; cancelLabel?: string; onConfirm: () => void; onCancel: () => void };

export default function ConfirmDialog({ open, title, body, confirmLabel, cancelLabel = "Cancel", onConfirm, onCancel }: Props) {
  const id = useId();
  const cancelRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    cancelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onCancel(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onCancel}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
          <motion.div role="alertdialog" aria-modal="true" aria-labelledby={`${id}-t`} aria-describedby={`${id}-b`}
            initial={{ scale: 0.95, y: 8 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.97 }} onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-line bg-panel p-6 shadow-2xl">
            <h2 id={`${id}-t`} className="font-display text-xl font-bold">{title}</h2>
            <p id={`${id}-b`} className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
            <div className="mt-6 flex justify-end gap-3">
              <button ref={cancelRef} onClick={onCancel} className="rounded-lg border border-line px-4 py-2 text-sm font-medium hover:border-acc">{cancelLabel}</button>
              <button onClick={onConfirm} className="rounded-lg bg-acc2 px-4 py-2 text-sm font-semibold text-on">{confirmLabel}</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
