import { loadContent } from "@/lib/db";
import { ListEditor } from "@/components/admin/Editors";
import { experienceFields } from "@/lib/fields";

export const dynamic = "force-dynamic";

export default async function Page() {
  const c = await loadContent();
  return (
    <div className="flex flex-col gap-6">
      <div><h1 className="font-display text-3xl font-bold">Experience</h1><p className="mt-1 text-muted">Jobs, education and milestones. They appear in the git-log timeline, newest first.</p></div>
      <ListEditor storageKey="experience" initial={c.experience as never} fields={experienceFields} blank={{ kind: "Job", role: "", company: "", start: "", end: "", summary: "" }} titleKey="role" noun="entry" />
    </div>
  );
}
