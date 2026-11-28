import { themeKeys, themes } from "./themes";

export type Field = {
  key: string; label: string; wide?: boolean; hint?: string;
  type: "text" | "textarea" | "select" | "checkbox" | "image" | "number" | "color";
  options?: { value: string; label: string }[];
};
const opts = (a: string[]) => a.map((v) => ({ value: v, label: v }));

export const settingsFields: Field[] = [
  { key: "avatar", label: "Avatar", type: "image", wide: true },
  { key: "name", label: "Full name", type: "text" },
  { key: "role", label: "Job title", type: "text" },
  { key: "headlineMain", label: "Headline", type: "text", wide: true, hint: "Plain part of the big headline" },
  { key: "headlineAccent", label: "Headline (accent colour part)", type: "text", wide: true },
  { key: "intro", label: "Intro paragraph", type: "textarea", wide: true },
  { key: "seoDescription", label: "Search-result description (SEO)", type: "textarea", wide: true, hint: "About 120–155 characters, with your name, role and main skills. Empty = the intro paragraph is shortened." },
  { key: "location", label: "Location", type: "text" },
  { key: "email", label: "Email", type: "text" },
  { key: "phone", label: "Phone", type: "text" },
  { key: "github", label: "GitHub URL", type: "text" },
  { key: "linkedin", label: "LinkedIn URL", type: "text" },
  { key: "cvUrl", label: "CV link (PDF URL)", type: "text", wide: true },
  { key: "yearsExperience", label: "Years of experience", type: "number" },
  { key: "openToWork", label: "Show “Open to work”", type: "checkbox" },
  { key: "nowBuilding", label: "Now building", type: "text", wide: true },
  { key: "nowStudying", label: "Now studying", type: "text", wide: true },
  { key: "theme", label: "Theme", type: "select", options: themeKeys.map((k) => ({ value: k, label: themes[k].label })) },
  { key: "accent", label: "Custom accent colour (optional)", type: "color", hint: "Leave empty to use the theme colour" },
];

export const projectFields: Field[] = [
  { key: "title", label: "Title", type: "text" },
  { key: "kind", label: "Category", type: "text", hint: "e.g. ERP, Desktop, Real-time" },
  { key: "summary", label: "Description", type: "textarea", wide: true },
  { key: "tags", label: "Tech tags (comma separated)", type: "text", wide: true },
  { key: "year", label: "Year", type: "text" },
  { key: "link", label: "Link (optional)", type: "text" },
  { key: "featured", label: "Featured (shown in the hero code card)", type: "checkbox" },
  { key: "role", label: "Your role", type: "text", hint: "Case study: fill any field below and this project gets its own page" },
  { key: "company", label: "Company / client", type: "text" },
  { key: "timeline", label: "Timeline", type: "text" },
  { key: "slug", label: "Page address (optional)", type: "text", hint: "Defaults to the title, e.g. sahlisoft-pos" },
  { key: "cover", label: "Cover image", type: "image", wide: true },
  { key: "problem", label: "Problem", type: "textarea", wide: true },
  { key: "approach", label: "What you built", type: "textarea", wide: true },
  { key: "challenges", label: "Challenges", type: "textarea", wide: true },
  { key: "result", label: "Result", type: "textarea", wide: true, hint: "Only real numbers and outcomes" },
];
export const experienceFields: Field[] = [
  { key: "kind", label: "Type", type: "select", options: opts(["Job", "Education", "Milestone"]) },
  { key: "role", label: "Role / degree", type: "text" },
  { key: "company", label: "Company / school", type: "text" },
  { key: "start", label: "Start (YYYY-MM)", type: "text" },
  { key: "end", label: "End (YYYY-MM, empty = present)", type: "text" },
  { key: "summary", label: "Summary", type: "textarea", wide: true },
];
export const skillFields: Field[] = [
  { key: "name", label: "Skill", type: "text" },
  { key: "level", label: "Level", type: "select", options: opts(["Core", "Strong", "Familiar"]) },
];
