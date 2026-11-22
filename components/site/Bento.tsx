import type { Project, Settings, Skill } from "@/lib/types";
import CountUp from "./CountUp";
import OfflineDemo from "./OfflineDemo";

const tile = "flex flex-col gap-3 rounded-3xl border border-line bg-panel p-7";
const levels = ["Core", "Strong", "Familiar"] as const;

export default function Bento({ s, projects, skills }: { s: Settings; projects: Project[]; skills: Skill[] }) {
  return (
    <section id="glance" aria-labelledby="glance-h" className="flex flex-col gap-9">
      <h2 id="glance-h" className="font-display text-4xl font-bold leading-tight sm:text-5xl">Try the idea behind my work.</h2>
      <div className="grid gap-5 md:grid-cols-4">
        <div className={`${tile} gap-5 bg-gradient-to-br from-acc/15 to-panel md:col-span-2 md:row-span-2`}>
          <p className="font-mono text-sm text-muted">Offline-first POS demo</p>
          <h3 className="font-display text-3xl font-bold leading-tight">Sales that survive no internet.</h3>
          <OfflineDemo />
          <p className="text-sm text-muted">Go online and the queue syncs, the way the real POS does.</p>
        </div>
        <div className={tile}><p className="font-mono text-sm text-muted">Experience</p><p className="font-display text-6xl font-bold leading-none text-acc"><CountUp to={s.yearsExperience} suffix="+" /></p><p className="text-sm text-muted">years in production web apps</p></div>
        <div className={tile}><p className="font-mono text-sm text-muted">Projects</p><p className="font-display text-6xl font-bold leading-none text-acc2"><CountUp to={projects.length} /></p><p className="text-sm text-muted">listed on this site</p></div>
        <div className={`${tile} bg-code font-mono text-sm leading-7 text-[#E8E8EE] md:col-span-2`}>
          <p><span className="text-acc">$</span> now --building</p><p className="text-[#9AA7BC]">{s.nowBuilding}</p>
          <p><span className="text-acc">$</span> now --studying</p><p className="text-[#9AA7BC]">{s.nowStudying}</p>
        </div>
        <div className={`${tile} md:col-span-4`}>
          <p className="font-mono text-sm text-muted">Skills, by how deeply I use them</p>
          <div className="grid gap-5 sm:grid-cols-3">
            {levels.map((l) => (
              <div key={l}><p className="mb-2 font-display text-lg font-bold">{l}</p>
                <div className="flex flex-wrap gap-2">{skills.filter((k) => k.level === l).map((k) => <span key={k.id} className="rounded-full border border-line px-3 py-1 text-sm">{k.name}</span>)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
