import type { Metadata } from "next"

import { HomeGrid } from "@/components/docs/home-grid"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
}

export default function HomePage() {
  return <HomeGrid />
}
