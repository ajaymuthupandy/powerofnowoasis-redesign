# Power of Now Oasis — website redesign

Single-page redesign of [powerofnowoasis.com](https://powerofnowoasis.com), a beachfront yoga school and retreat centre in Sanur, Bali.

Live: https://powerofnowoasis-redesign.vercel.app

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4 plus hand-written styles in `src/app/globals.css`
- Motion (`motion/react`) for animation and interaction
- Fonts: Fuzzy Bubbles (closest match to the logo lettering) and Garet (the original site's font, in `src/fonts`)

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start   # production build
```

## Structure

- `src/app/page.tsx` — the page, section by section
- `src/components/` — one component per section, plus interactions (lightbox, breathing turtle, retreat planner)
- `src/lib/content.ts` — shared content: contact details, prices, reviews
- `public/images`, `public/brand` — original photos and logos, re-encoded as WebP / optimized PNG

## Deploy

The Vercel project `powerofnowoasis-redesign` is connected to this repo: every push to `main` deploys to production.
