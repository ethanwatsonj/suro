"use client"

import Link from "next/link"

import { previews } from "@/components/docs/previews"
import { componentDocs } from "@/lib/component-docs"
import { componentNav } from "@/lib/nav"

export function HomeGrid() {
  return (
    <ul className="grid auto-rows-min grid-cols-1 gap-px bg-border md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {componentNav.map((item) => {
        const slug = item.slug as keyof typeof previews
        const doc = componentDocs[slug]

        return (
          <li
            key={item.href}
            className="relative flex aspect-square w-full min-w-0 items-center justify-center self-stretch bg-background"
          >
            <Link
              href={item.href}
              className="absolute top-4 left-4 z-10 text-base font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {doc.title}
            </Link>
            <div className="flex w-full min-w-0 items-center justify-center p-8">
              {previews[slug]}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
