"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

export type TocItem = { id: string; title: string; nested: boolean }

/** A heading counts as current once it passes this far below the top of the window. */
const ACTIVE_OFFSET = 120

export function TableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = React.useState<string | undefined>(
    items[0]?.id
  )

  React.useEffect(() => {
    function update() {
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2
      const passed = items.filter((item) => {
        const element = document.getElementById(item.id)
        return element && element.getBoundingClientRect().top <= ACTIVE_OFFSET
      })
      const current = atEnd ? items.at(-1) : (passed.at(-1) ?? items[0])
      setActiveId(current?.id)
    }

    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [items])

  return (
    <nav aria-label="On this page" className="sticky top-22">
      <p className="mb-3 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
        On this page
      </p>
      <ul className="flex flex-col border-l">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={activeId === item.id ? "location" : undefined}
              className={cn(
                "-ml-px block border-l border-transparent py-1 pl-4 text-[13px] text-muted-foreground transition-colors duration-[120ms] ease-out hover:text-foreground aria-[current=location]:border-interactive aria-[current=location]:font-medium aria-[current=location]:text-foreground",
                item.nested && "pl-7"
              )}
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
