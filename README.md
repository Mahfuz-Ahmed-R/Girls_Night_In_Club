# Girls Night In Club

Cozy girls' night in ideas: craft nights, presentation nights, adult sleepovers, and budget hosting.

- **Pinterest Account:** @girlsnightinclub
- **Stack:** Next.js 15 (App Router), TypeScript, Vercel Web Analytics

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:
- `NEXT_PUBLIC_SITE_URL`: Live canonical URL (defaults to `https://girls-night-in-club.pages.dev` when unset)
- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: Google Analytics 4 Measurement ID (`G-...`)
- `NEXT_PUBLIC_PINTEREST_CLAIM`: Pinterest `p:domain_verify` content string
- `NEXT_PUBLIC_GSC_VERIFICATION`: Google Search Console verification meta content
- `NEXT_PUBLIC_BING_VERIFICATION`: Bing Webmaster Tools verification meta content

## How to Add a New Post

1. Add a new hero image in `public/images/<slug>.webp` (1200x800 WebP recommended).
2. Add a new entry to `src/data/posts.json` with a unique permanent `slug`, `title`, `category`, `categorySlug`, `excerpt`, `intro`, `sections`, `checklist` / `recipe` / `table` / `calculatorType`, and `faqs`.
3. `sitemap.xml` and `feed.xml` update automatically on build.

## Deploy on Cloudflare Pages

Live site: https://girls-night-in-club.pages.dev (static export, `output: "export"` in `next.config.ts`).

1. Connect this repo in Cloudflare Pages with build command `npm run build` and output directory `out`.
2. Add the environment variables above if needed (`NEXT_PUBLIC_SITE_URL` already defaults to the live pages.dev URL).
3. Deploy and verify `/sitemap.xml`, `/robots.txt`, `/ads.txt`, and `/llms.txt`.

Post photos are illustrative stock images; sources are listed in `IMAGE-CREDITS.md`.
