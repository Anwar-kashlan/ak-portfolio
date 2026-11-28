import type { Metadata, Viewport } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import SiteAnalytics from "@/components/SiteAnalytics";
import { fontVars } from "@/lib/fonts";
import { getContent } from "@/lib/db";
import { siteDescription, siteUrl } from "@/lib/site";
import { themeCss, themes, type ThemeKey } from "@/lib/themes";

export async function generateMetadata(): Promise<Metadata> {
  const { settings: s } = await getContent();
  const title = `${s.name} | ${s.role}`;
  const description = siteDescription(s);
  return {
    metadataBase: new URL(siteUrl()),
    title: { default: title, template: `%s | ${s.name}` },
    description,
    applicationName: s.name,
    authors: [{ name: s.name }],
    creator: s.name,
    alternates: { canonical: "/" },
    openGraph: { type: "website", siteName: s.name, title, description, url: "/", locale: "en_US" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export async function generateViewport(): Promise<Viewport> {
  const { settings: s } = await getContent();
  return { themeColor: (themes[s.theme as ThemeKey] ?? themes.blue).p[0] };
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
