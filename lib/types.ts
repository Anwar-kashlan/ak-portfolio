import type { ThemeKey } from "./themes";

export type Settings = {
  name: string; role: string; headlineMain: string; headlineAccent: string; intro: string;
  location: string; email: string; phone: string; github: string; linkedin: string; cvUrl: string;
  avatar: string; openToWork: boolean; yearsExperience: number; nowBuilding: string; nowStudying: string;
  theme: ThemeKey; accent: string; seoDescription?: string;
};
export type Project = {
  id: string; title: string; kind: string; summary: string; tags: string; year: string; link: string; featured: boolean;
  slug?: string; role?: string; company?: string; timeline?: string; cover?: string;
  problem?: string; approach?: string; challenges?: string; result?: string;
};
export type Experience = { id: string; kind: "Job" | "Education" | "Milestone"; role: string; company: string; start: string; end: string; summary: string };
export type Skill = { id: string; name: string; level: "Core" | "Strong" | "Familiar" };
export type Content = { settings: Settings; projects: Project[]; experience: Experience[]; skills: Skill[] };
export type ContentKey = keyof Content;
export const contentKeys: ContentKey[] = ["settings", "projects", "experience", "skills"];
