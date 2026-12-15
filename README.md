# Enchanted Portfolio

A mobile-first, single-page portfolio built with Next.js (App Router), TypeScript and Tailwind CSS. Scroll through a small magical land: trailhead, workshop, spell library, map, traveller and lantern gate.

## Edit content
Everything lives in `content/site.ts` (typed by `content/types.ts`). Search for `TODO` to find open items. Alternative pitch/bio wordings are in `content/pitchAndBioOptions.ts`.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run lint
```

## Deploy (Vercel)
`npx vercel` or import the GitHub repo at vercel.com/new. Optionally set `NEXT_PUBLIC_SITE_URL` to your final domain.

## Structure
- `app/` routes, metadata, sitemap, robots, OG image
- `components/ui|layout|sections` small single-purpose components
- `hooks/` scroll progress, active section, theme
- `lib/` tiny pure helpers

## License
MIT (see `LICENSE`). The text, bio and project descriptions in `content/` are personal content; please replace them if you reuse this template.
