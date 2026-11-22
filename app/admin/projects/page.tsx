import { loadContent } from "@/lib/db";
import { ListEditor } from "@/components/admin/Editors";
import { projectFields } from "@/lib/fields";

export const dynamic = "force-dynamic";

export default async function Page() {
  const c = await loadContent();
  return (
    <div className="flex flex-col gap-6">
      <div><h1 className="font-display text-3xl font-bold">Projects</h1><p className="mt-1 text-muted">Add, edit, reorder or remove projects. The top project in the list appears first.</p></div>
      <ListEditor storageKey="projects" initial={c.projects as never} fields={projectFields} blank={{ title: "", kind: "", summary: "", tags: "", year: "", link: "", featured: false }} titleKey="title" noun="project" />
    </div>
  );
}
