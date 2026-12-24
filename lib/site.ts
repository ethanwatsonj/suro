export const site = {
  name: "Suro",
  title: "Suro",
  description:
    "A personal design system. Headless React, Geist type, Linear craft.",
  registryName: "suro",
  registryUrl:
    process.env.NEXT_PUBLIC_REGISTRY_URL ??
    "https://suro-ten.vercel.app/r/{name}.json",
} as const
