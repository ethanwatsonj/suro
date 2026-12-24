export const site = {
  name: "Suro",
  title: "Suro",
  description:
    "A personal design system. Headless React, Geist type, Linear craft.",
  registryName: "suro",
  registryUrl:
    process.env.NEXT_PUBLIC_REGISTRY_URL ??
    "https://YOUR_DOMAIN/r/{name}.json",
} as const
