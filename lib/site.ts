import type { Settings } from "./types";

/** Canonical site URL. Set NEXT_PUBLIC_SITE_URL to your custom domain once you have one. */
export function siteUrl() {
  const set = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (set) return set.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3000";
}

/** Search-result description: your own SEO text, or the intro cut to ~155 characters. */
export function siteDescription(s: Settings) {
  const own = s.seoDescription?.trim();
  if (own) return own;
  const t = s.intro.trim();
  if (t.length <= 155) return t;
  const cut = t.slice(0, 155);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}
