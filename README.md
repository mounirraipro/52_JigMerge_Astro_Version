# JigMerge Astro Version

Standalone Astro website for JigMerge, a free browser tile merge puzzle game.

## Included

- Astro static site structure copied from the completed template.
- Embedded JigMerge game under `public/game`.
- Puzzle level assets under `public/levels`.
- JigMerge favicon copied from the reference project.
- Blog posts copied from the reference project and expanded for long-form SEO.
- Reusable routes for play, games, categories, blog, FAQ, about, contact, privacy, terms, robots, and sitemap.

## Setup

```bash
npm install
npm run dev
```

Set production values in `.env`. `SITE_URL` must be the final public origin so Astro can generate correct canonical URLs:

```bash
SITE_URL=https://jigmerge.com
PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
PUBLIC_GTM_ID=GTM-54MGXT3W
```

## Content

- Global metadata lives in `src/data/siteConfig.ts`.
- Route SEO and JSON-LD helpers live in `src/data/seo.ts`.
- Static guide, legal, and support copy lives in `src/data/pageContent.ts`.
- JigMerge collections and puzzle counts live in `src/data/gameData.ts`.
- Blog articles live in `src/data/articles.ts`.
- Related external game pages live in `src/data/externalGames.ts`.

The main playable iframe should load `/game/index.html`.
