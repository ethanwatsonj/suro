export const site = {
  name: "Suro",
  title: "Suro",
  description:
    "A personal design system that mirrors Grabbit for desktop. Headless React, Geist type, quiet chrome.",
  registryName: "suro",
  repoUrl: "https://github.com/ethanwatsonj/suro",
  registryUrl:
    process.env.NEXT_PUBLIC_REGISTRY_URL ??
    "https://suro-ten.vercel.app/r/{name}.json",
} as const
