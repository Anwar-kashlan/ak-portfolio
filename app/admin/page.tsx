import { loadContent } from "@/lib/db";
import { SettingsEditor } from "@/components/admin/Editors";
import { settingsFields } from "@/lib/fields";

export const dynamic = "force-dynamic";

export default async function Page() {
  const { settings } = await loadContent();
  return (
    <div className="flex flex-col gap-6">
      <div><h1 className="font-display text-3xl font-bold">Profile &amp; theme</h1><p className="mt-1 text-muted">Your name, contact details, avatar and the look of the site.</p></div>
      <SettingsEditor initial={settings as never} fields={settingsFields} />
    </div>
  );
}
