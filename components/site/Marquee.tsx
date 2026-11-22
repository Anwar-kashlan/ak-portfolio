export default function Marquee({ items }: { items: string[] }) {
  const row = items.map((t) => t.toUpperCase()).join(" / ") + " / ";
  return (
    <div aria-hidden className="overflow-hidden border-y border-line py-4 font-mono text-2xl font-semibold text-muted">
      <div className="marquee flex w-max whitespace-nowrap"><span>{row}</span><span>{row}</span><span>{row}</span><span>{row}</span></div>
    </div>
  );
}
