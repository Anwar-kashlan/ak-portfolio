import { neon } from "@neondatabase/serverless";
import { unstable_cache } from "next/cache";
import { defaults } from "./defaults";
import { contentKeys, type Content, type ContentKey } from "./types";
import { seedDatabase } from "./seed";

// One tiny table: key ("settings" | "projects" | ...) -> JSON value.
// Public pages read it once, cached by tag, so visitors never wait on the database.

export async function loadContent(): Promise<Content> {
  if (!process.env.DATABASE_URL) return defaults;
  try {
    const rows = await neon(process.env.DATABASE_URL)`SELECT key, value FROM content`;
    const out: Content = { ...defaults, settings: { ...defaults.settings } };
    for (const r of rows) {
      if (!contentKeys.includes(r.key as ContentKey)) continue;
      if (r.key === "settings") out.settings = { ...defaults.settings, ...r.value };
      else (out as Record<string, unknown>)[r.key] = r.value;
    }
    return out;
  } catch {
    return defaults; // table not created yet, or database unreachable
  }
}

export const getContent = unstable_cache(loadContent, ["content-v1"], { tags: ["content"] });

export async function saveKey(key: ContentKey, value: unknown) {
  if (!contentKeys.includes(key)) throw new Error("Unknown key");
  await seedDatabase(process.env.DATABASE_URL!); // first save also loads the CV defaults for every other section
  const sql = neon(process.env.DATABASE_URL!);
  await sql`INSERT INTO content (key, value) VALUES (${key}, ${JSON.stringify(value)}::jsonb)
            ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`;
}
