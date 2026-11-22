import type { Settings } from "@/lib/types";
import CommandPalette, { type Cmd } from "./CommandPalette";

export default function Nav({ s, cmds }: { s: Settings; cmds: Cmd[] }) {
  const link = "text-muted transition-colors hover:text-ink";
  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 pt-8">
      <a href="#top" className="font-mono text-base font-semibold">ak@portfolio<span className="text-acc">:~$</span></a>
      <div className="flex gap-6 text-sm font-medium">
        <a className={link} href="#work">Work</a><a className={link} href="#journey">Journey</a><a className={link} href="#contact">Contact</a>
      </div>
      <div className="flex items-center gap-3">
        <CommandPalette cmds={cmds} />
        {s.openToWork && (
          <span className="hidden items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-sm md:inline-flex">
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acc opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-acc" /></span>
            Open to work
          </span>
        )}
      </div>
    </nav>
  );
}
