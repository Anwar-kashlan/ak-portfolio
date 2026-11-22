import Link from "next/link";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { logout } from "./actions";
import SubmitButton from "@/components/ui/SubmitButton";

export const metadata = { title: "Admin", robots: { index: false } };
const links = [["/admin", "Profile & theme"], ["/admin/projects", "Projects"], ["/admin/experience", "Experience"], ["/admin/skills", "Skills"]];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) redirect("/login");
  return (
    <div className="mx-auto flex min-h-dvh max-w-5xl flex-col gap-8 px-6 py-8 md:flex-row">
      <aside className="flex shrink-0 flex-col gap-1 md:w-52">
        <p className="mb-3 font-mono text-sm font-semibold">admin<span className="text-acc">:~$</span></p>
        {links.map(([href, label]) => <Link key={href} href={href} className="rounded-lg px-3 py-2 text-sm hover:bg-panel">{label}</Link>)}
        <Link href="/" target="_blank" className="mt-4 rounded-lg px-3 py-2 text-sm text-acc hover:bg-panel">View site</Link>
        <form action={logout}><SubmitButton className="w-full justify-start rounded-lg px-3 py-2 text-sm text-muted hover:bg-panel">Log out</SubmitButton></form>
      </aside>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
