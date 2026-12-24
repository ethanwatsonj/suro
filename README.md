# Suro

Personal design system. Headless React (Base UI + shadcn), Geist type, Linear craft. Tokens are the Grabbit 10-tint palettes.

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

JSON is written to `public/r`. After deploy:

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
