import type { Project } from "./types";

export const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const projectSlug = (p: Project) => p.slug?.trim() || slugify(p.title);
/** A project gets its own page as soon as any case-study field is filled in. */
export const hasCaseStudy = (p: Project) => Boolean(p.problem || p.approach || p.challenges || p.result || p.cover);
