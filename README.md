# Portfolio (Next.js + Tailwind + admin panel)

Public site is static and fast. `/admin` edits everything with no code changes:
profile, avatar, theme and accent colour, contact details, projects, experience, skills.

## How it works
- Content lives in one tiny Postgres table (`content`: key -> JSON). It is created automatically on your first save.
- The public page reads it through a cache tag. Saving in `/admin` calls `revalidateTag`, so visitors get a fresh static page within seconds and never wait on the database.
- Until you save, the site shows the defaults from `lib/defaults.ts` (based on your CV).
- Avatar images are uploaded to Vercel Blob.
- Login is a single password (`ADMIN_PASSWORD`), stored as a signed 7-day cookie.

## Seed the database with your CV data
```bash
npm run seed          # creates the table, fills missing sections, never overwrites your edits
npm run seed:force    # resets everything to the CV defaults
```
The first save from `/admin` also seeds any missing section automatically.

## Themes
8 dark themes (Midnight mint, Amber, Violet neon, Ocean and sand, Forest, Rose, Sunset, Mono and red). Pick one in `/admin` and optionally override the accent colour. Add a theme in `lib/themes.ts` (one line).

## Versions and security
- Next.js 16.4.6, React 19.3.1, Tailwind CSS 4.3.x. Needs Node.js 20.9 or newer.
- Keep Next.js at 16.4.5 or later and React at 19.3.1 or later: earlier releases have published security fixes.
- The `~` ranges accept patch updates only. Run `npm audit` and `npm update` now and then, and turn on Dependabot on GitHub.
- Do not enable `cacheComponents` in `next.config.ts` without migrating `lib/db.ts` (it uses `unstable_cache`).

## Run locally
```bash
npm install
cp .env.example .env.local   # fill the values
npm run dev                  # http://localhost:3000  and  /admin
```
Without `DATABASE_URL` the site still runs (defaults), but saving is disabled.

## Deploy on Vercel
1. Push to GitHub and import the repo in Vercel.
2. Project > Storage: add **Neon Postgres** (sets `DATABASE_URL`) and a **Blob** store (sets `BLOB_READ_WRITE_TOKEN`).
3. Project > Settings > Environment Variables: add `ADMIN_PASSWORD` (long passphrase) and `AUTH_SECRET` (`openssl rand -base64 32`).
4. Redeploy, open `/login`, then edit everything from `/admin`.

## Case studies and search
- Fill any case-study field on a project (role, problem, what you built, result, cover image) and `/work/<slug>` is created automatically; the Work list then links to it.
- `Ctrl K` / the Search button opens a palette that jumps to sections, projects, skills and your contact links. It is built from the same data, so new content is searchable instantly.

## Analytics
Vercel Web Analytics (cookieless) is included. After deploying, open the project in Vercel > Analytics and click Enable. It only collects on the deployed site, not on localhost, and `/admin` and `/login` are excluded.

## SEO
- Title, description, canonical link, Open Graph and Twitter cards come from `/admin` (see the SEO description field). Case studies get their own.
- `app/opengraph-image.tsx` draws the share-preview picture; `sitemap.xml` and `robots.txt` are generated; the home page includes Person structured data.
- Set `NEXT_PUBLIC_SITE_URL` to your final domain, then add the site to Google Search Console and submit `/sitemap.xml`.

## Structure
- `lib/` data layer (db, auth, defaults, themes, field definitions)
- `components/site/` public sections (Hero, Bento, Work, Journey, Contact)
- `components/admin/Editors.tsx` generic settings and list editors
- `app/admin/*` admin pages, `app/api/upload` avatar upload

## Add a theme
Add an entry to `lib/themes.ts`; it appears in the admin Theme dropdown automatically.
