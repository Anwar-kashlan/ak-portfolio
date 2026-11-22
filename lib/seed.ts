import { neon } from "@neondatabase/serverless";
import { defaults } from "./defaults";
import { contentKeys } from "./types";

/** Creates the table and fills any missing section from the CV defaults. force=true overwrites everything. */
export async function seedDatabase(url: string, force = false) {
  const sql = neon(url);
  await sql`CREATE TABLE IF NOT EXISTS content (key text PRIMARY KEY, value jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now())`;
  for (const key of contentKeys) {
    const value = JSON.stringify(defaults[key]);
    if (force) await sql`INSERT INTO content (key, value) VALUES (${key}, ${value}::jsonb) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`;
    else await sql`INSERT INTO content (key, value) VALUES (${key}, ${value}::jsonb) ON CONFLICT (key) DO NOTHING`;
  }
}
