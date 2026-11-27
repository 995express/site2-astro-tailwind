# Star Magic Healing — Homepage Recreation

Recreation of https://www.starmagichealing.org/ built with **Astro** and **Tailwind CSS v4**.

## Tech
- Astro (static HTML output)
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Zero JavaScript (mobile menu uses a CSS checkbox hack)
- Images hotlinked from the source site (configurable in `src/data/images.ts`)

## Scripts
- `npm run dev` — local dev server (http://localhost:4321)
- `npm run build` — static build to `dist/`
- `npm run preview` — preview the production build locally

## Deploy to Cloudflare Pages
1. Push this repo to GitHub.
2. In Cloudflare Pages, connect the repository.
3. Build settings:
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: `20` (set `NODE_VERSION=20` environment variable, or it's picked up from `.nvmrc`/`engines`)
4. Save and deploy.

No build environment variables or secrets are required.
