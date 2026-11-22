import { loadContent } from "@/lib/db";
import { ListEditor } from "@/components/admin/Editors";
import { skillFields } from "@/lib/fields";

export const dynamic = "force-dynamic";

export default async function Page() {
  const c = await loadContent();
  return (
    <div className="flex flex-col gap-6">
      <div><h1 className="font-display text-3xl font-bold">Skills</h1><p className="mt-1 text-muted">Skills are grouped by level on the site and scroll in the strip under the hero.</p></div>
      <ListEditor storageKey="skills" initial={c.skills as never} fields={skillFields} blank={{ name: "", level: "Strong" }} titleKey="name" noun="skill" />
    </div>
  );
}
