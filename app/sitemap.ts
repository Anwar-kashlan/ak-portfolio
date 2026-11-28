import type { MetadataRoute } from "next";
import { getContent } from "@/lib/db";
import { siteUrl } from "@/lib/site";
import { hasCaseStudy, projectSlug } from "@/lib/slug";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteUrl();
  const { projects } = await getContent();
  const now = new Date();
  return [
    { url: base, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...projects.filter(hasCaseStudy).map((p) => ({ url: `${base}/work/${projectSlug(p)}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
