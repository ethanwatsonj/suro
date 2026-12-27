# Suro

Personal design system. Headless React (Base UI + shadcn), Geist type, Linear craft.

Suro is a reference for how [grabbit-desktop](https://github.com/ethanwatsonj/grabbit-desktop) looks today: its palettes, semantic light and dark colors, 2/4/6 radii, elevation, and control styles. The app does not depend on Suro. When its design changes, `src/renderer/src/styles/global.css` there is the source to copy from.

The primary button follows the light blue Save button in the annotator. Some Grabbit screens still use the darker `--primary` for buttons; Suro calls that color `interactive` and keeps it for switches, checkboxes, and links.

Two deliberate differences: Suro keeps a visible blue focus ring, and it has a 32px `lg` button that the app does not use.

This repo is two things:

1. A docs site you can host on Vercel (Geist-style reference)
2. A shadcn registry other projects can install from (`npx shadcn add @suro/button`)

## Develop

```bash
npm install
npm run dev
```

## Registry

```bash
npm run registry:build
```

JSON is written to `public/r`. Projects that install from it need Tailwind v4 and a `components.json` (run `npx shadcn@latest init` first). Then:

```bash
npx shadcn@latest registry add @suro=https://suro-ten.vercel.app/r/{name}.json
npx shadcn@latest add @suro/theme
npx shadcn@latest add @suro/button
```

If the site moves to another domain, set `NEXT_PUBLIC_REGISTRY_URL` on Vercel to `https://<domain>/r/{name}.json`.

## Stack

- Next.js App Router
- Tailwind v4
- shadcn nova / Base UI
- Geist Sans + Geist Mono
