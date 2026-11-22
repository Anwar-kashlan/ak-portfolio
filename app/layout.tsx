import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import SiteAnalytics from "@/components/SiteAnalytics";
import { fontVars } from "@/lib/fonts";
import { getContent } from "@/lib/db";
import { themeCss } from "@/lib/themes";

export async function generateMetadata(): Promise<Metadata> {
  const { settings: s } = await getContent();
  return { title: `${s.name} | ${s.role}`, description: s.intro };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { settings: s } = await getContent();
  return (
    <html lang="en" className={fontVars}>
      <head><style dangerouslySetInnerHTML={{ __html: themeCss(s.theme, s.accent) }} /></head>
      <body className="bg-bg font-sans text-ink antialiased"><Providers>{children}</Providers><SiteAnalytics /></body>
    </html>
  );
}
