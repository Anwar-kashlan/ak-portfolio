import { seedDatabase } from "../lib/seed";

const url = process.env.DATABASE_URL;
if (!url) { console.error("DATABASE_URL is missing. Add it to .env.local first."); process.exit(1); }
const force = process.argv.includes("--force");

seedDatabase(url, force)
  .then(() => console.log(force ? "Database reset to the CV defaults." : "Database ready. Missing content was filled from the CV defaults; existing content was left untouched."))
  .catch((e) => { console.error("Seed failed:", e instanceof Error ? e.message : e); process.exit(1); });
