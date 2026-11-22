"use client";
import { useState, useTransition } from "react";
import type { Field } from "@/lib/fields";
import type { ContentKey } from "@/lib/types";
import { saveContent } from "@/app/admin/actions";
import Spinner from "@/components/ui/Spinner";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

type Item = Record<string, unknown>;
type Status = { ok: boolean; message: string } | null;
const input = "w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm outline-none focus:border-acc";

async function upload(file: File): Promise<string> {
  const fd = new FormData(); fd.append("file", file);
  const r = await fetch("/api/upload", { method: "POST", body: fd });
  const text = await r.text(); // never assume the body is JSON
  let j: { url?: string; error?: string } = {};
  try { j = JSON.parse(text); } catch {}
  if (!r.ok || !j.url) {
    throw new Error(j.error ?? (r.status === 413 ? "The image is too large for the server. Use one under 4 MB." : `Upload failed (HTTP ${r.status}). Check BLOB_READ_WRITE_TOKEN and the server log.`));
  }
  return j.url;
}

function ImageField({ value, onChange, onError }: { value: string; onChange: (v: string) => void; onError: (m: string) => void }) {
  const [local, setLocal] = useState("");
  const [busy, setBusy] = useState(false);
  const shown = local || value;
  async function pick(file: File) {
    setLocal(URL.createObjectURL(file)); // show the chosen image immediately
    setBusy(true);
    try { onChange(await upload(file)); }
    catch (e) { setLocal(""); onError(e instanceof Error ? e.message : "Upload failed"); }
    finally { setBusy(false); }
  }
  return (
    <div className="flex items-center gap-4">
      <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-line bg-bg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {shown ? <img src={shown} alt="Selected preview" className="h-full w-full object-cover" /> : <span className="flex h-full items-center justify-center text-xs text-muted">No image</span>}
        {busy && <span className="absolute inset-0 flex items-center justify-center bg-black/55 text-white"><Spinner className="h-6 w-6" /></span>}
      </div>
      <div className="flex flex-col items-start gap-2">
        <label className="cursor-pointer rounded-lg border border-line px-3 py-1.5 text-sm font-medium focus-within:outline focus-within:outline-2 focus-within:outline-acc hover:border-acc">
          {busy ? "Uploading..." : shown ? "Change image" : "Choose image"}
          <input type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} className="sr-only"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) pick(f); e.target.value = ""; }} />
        </label>
        {shown && !busy && <button type="button" onClick={() => { setLocal(""); onChange(""); }} className="text-sm text-muted underline">Remove image</button>}
        <span className="text-xs text-muted">JPG, PNG or WebP, up to 4 MB. Click Save changes after it uploads.</span>
      </div>
    </div>
  );
}

function FieldInput({ f, value, onChange, onError }: { f: Field; value: unknown; onChange: (v: unknown) => void; onError: (m: string) => void }) {
  const v = (value as string) ?? "";
  if (f.type === "textarea") return <textarea rows={3} className={input} value={v} onChange={(e) => onChange(e.target.value)} />;
  if (f.type === "select") return <select className={input} value={v} onChange={(e) => onChange(e.target.value)}>{f.options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</select>;
  if (f.type === "checkbox") return <input type="checkbox" className="h-5 w-5 accent-[var(--acc)]" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />;
  if (f.type === "number") return <input type="number" min={0} className={input} value={Number(value ?? 0)} onChange={(e) => onChange(Number(e.target.value))} />;
  if (f.type === "color") return (
    <div className="flex flex-wrap items-center gap-3">
      <input type="color" aria-label={f.label} value={v || "#78E1C8"} onChange={(e) => onChange(e.target.value)} className="h-9 w-14 cursor-pointer rounded border border-line bg-bg" />
      <button type="button" onClick={() => onChange("")} className="text-sm text-muted underline">Use theme colour</button>
      <span className="font-mono text-xs text-muted">{v || "theme default"}</span>
    </div>
  );
  if (f.type === "image") return <ImageField value={v} onChange={onChange} onError={onError} />;
  return <input className={input} value={v} onChange={(e) => onChange(e.target.value)} />;
}

function Fields({ fields, item, set, onError }: { fields: Field[]; item: Item; set: (k: string, v: unknown) => void; onError: (m: string) => void }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => (
        <div key={f.key} className={`flex flex-col gap-1.5 text-sm ${f.wide || f.type === "textarea" || f.type === "image" ? "sm:col-span-2" : ""}`}>
          <label className="flex flex-col gap-1.5">
            <span className="font-medium">{f.label}</span>
            {f.type !== "image" && <FieldInput f={f} value={item[f.key]} onChange={(v) => set(f.key, v)} onError={onError} />}
          </label>
          {f.type === "image" && <FieldInput f={f} value={item[f.key]} onChange={(v) => set(f.key, v)} onError={onError} />}
          {f.hint && <span className="text-xs text-muted">{f.hint}</span>}
        </div>
      ))}
    </div>
  );
}

function SaveBar({ pending, dirty, status, onSave }: { pending: boolean; dirty: boolean; status: Status; onSave: () => void }) {
  return (
    <div className="sticky bottom-0 -mx-1 flex flex-wrap items-center gap-4 border-t border-line bg-bg/90 px-1 py-4 backdrop-blur">
      <button onClick={onSave} disabled={pending} aria-busy={pending} className="inline-flex items-center gap-2 rounded-lg bg-acc px-5 py-2.5 font-semibold text-on disabled:cursor-wait disabled:opacity-70">
        {pending && <Spinner />}{pending ? "Saving..." : "Save changes"}
      </button>
      {status ? <p role="status" className={`text-sm ${status.ok ? "text-acc" : "text-acc2"}`}>{status.message}</p>
        : dirty && <p className="text-sm text-muted">You have unsaved changes.</p>}
    </div>
  );
}

export function SettingsEditor({ initial, fields }: { initial: Item; fields: Field[] }) {
  const [item, setItem] = useState<Item>(initial);
  const [status, setStatus] = useState<Status>(null);
  const [dirty, setDirty] = useState(false);
  const [pending, start] = useTransition();
  return (
    <div className="flex flex-col gap-8">
      <Fields fields={fields} item={item} set={(k, v) => { setItem((o) => ({ ...o, [k]: v })); setDirty(true); setStatus(null); }} onError={(m) => setStatus({ ok: false, message: m })} />
      <SaveBar pending={pending} dirty={dirty} status={status} onSave={() => start(async () => { const r = await saveContent("settings", item); setStatus(r); if (r.ok) setDirty(false); })} />
    </div>
  );
}

export function ListEditor({ storageKey, initial, fields, blank, titleKey, noun }: { storageKey: ContentKey; initial: Item[]; fields: Field[]; blank: Item; titleKey: string; noun: string }) {
  const [items, setItems] = useState<Item[]>(initial);
  const [status, setStatus] = useState<Status>(null);
  const [dirty, setDirty] = useState(false);
  const [toDelete, setToDelete] = useState<number | null>(null);
  const [pending, start] = useTransition();
  const change = (fn: (a: Item[]) => Item[]) => { setItems(fn); setDirty(true); setStatus(null); };
  const move = (i: number, d: number) => change((a) => { const b = [...a]; const j = i + d; if (j < 0 || j >= b.length) return a; [b[i], b[j]] = [b[j], b[i]]; return b; });
  const btn = "rounded-md border border-line px-2.5 py-1 text-xs hover:border-acc disabled:opacity-30";
  return (
    <div className="flex flex-col gap-4">
      {items.length === 0 && <p className="rounded-xl border border-dashed border-line p-6 text-center text-muted">No {noun}s yet. Add your first one.</p>}
      {items.map((it, i) => (
        <details key={String(it.id)} className="rounded-xl border border-line bg-panel p-4" open={i === items.length - 1 && items.length > initial.length}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
            <span className="font-semibold">{String(it[titleKey] || `New ${noun}`)}</span>
            <span className="flex gap-2" onClick={(e) => e.preventDefault()}>
              <button className={btn} disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up">Up</button>
              <button className={btn} disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label="Move down">Down</button>
              <button className={btn} onClick={() => setToDelete(i)}>Delete</button>
            </span>
          </summary>
          <div className="mt-4"><Fields fields={fields} item={it} set={(k, v) => change((a) => a.map((x, j) => (j === i ? { ...x, [k]: v } : x)))} onError={(m) => setStatus({ ok: false, message: m })} /></div>
        </details>
      ))}
      <button onClick={() => change((a) => [...a, { ...blank, id: crypto.randomUUID() }])} className="w-fit rounded-lg border border-dashed border-acc px-4 py-2 text-sm font-semibold text-acc">+ Add {noun}</button>
      <SaveBar pending={pending} dirty={dirty} status={status} onSave={() => start(async () => { const r = await saveContent(storageKey, items); setStatus(r); if (r.ok) setDirty(false); })} />
      <ConfirmDialog open={toDelete !== null} title={`Delete this ${noun}?`} body={toDelete !== null ? `“${String(items[toDelete]?.[titleKey] || `New ${noun}`)}” will be removed from the list. It leaves the live site only after you click Save changes.` : ""}
        confirmLabel="Delete" onCancel={() => setToDelete(null)} onConfirm={() => { change((a) => a.filter((_, j) => j !== toDelete)); setToDelete(null); }} />
    </div>
  );
}
