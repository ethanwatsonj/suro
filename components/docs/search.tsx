"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { SearchIcon } from "lucide-react"

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Kbd } from "@/components/ui/kbd"
import { navigation, topNav } from "@/lib/nav"
import { cn } from "@/lib/utils"

const pages = [
  ...topNav.map((item) => ({ ...item, group: "" })),
  ...navigation.flatMap((group) =>
    group.items.map((item) => ({ ...item, group: group.title }))
  ),
]

export function SearchButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-8 w-full items-center gap-2 rounded-md border border-input bg-secondary px-2.5 text-[13px] text-muted-foreground transition-colors duration-[120ms] ease-out outline-none hover:bg-accent focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <SearchIcon className="size-3.5" />
      Search…
      <Kbd className="ml-auto">⌘K</Kbd>
    </button>
  )
}

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey))
        return
      event.preventDefault()
      onOpenChange(true)
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [onOpenChange])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="top-[15vh] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-[480px]"
      >
        <DialogTitle className="sr-only">Search docs</DialogTitle>
        <SearchPanel onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const router = useRouter()
  const listId = React.useId()
  const [query, setQuery] = React.useState("")
  const [index, setIndex] = React.useState(0)

  const needle = query.trim().toLowerCase()
  const results = pages.filter((page) =>
    page.title.toLowerCase().includes(needle)
  )

  function go(href: string) {
    onClose()
    router.push(href)
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.nativeEvent.isComposing || results.length === 0) return
    if (event.key === "ArrowDown") {
      event.preventDefault()
      setIndex((index + 1) % results.length)
    } else if (event.key === "ArrowUp") {
      event.preventDefault()
      setIndex((index - 1 + results.length) % results.length)
    } else if (event.key === "Enter") {
      event.preventDefault()
      go(results[index].href)
    }
  }

  return (
    <>
      <div className="flex h-11 items-center gap-2 border-b px-4">
        <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
        <input
          autoFocus
          role="combobox"
          aria-label="Search docs"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={
            results[index] ? `${listId}-${index}` : undefined
          }
          placeholder="Search docs…"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value)
            setIndex(0)
          }}
          onKeyDown={onKeyDown}
          className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>
      <div
        id={listId}
        role="listbox"
        aria-label="Pages"
        className="max-h-80 overflow-y-auto p-1.5"
      >
        {results.map((page, i) => (
          <div
            key={page.href}
            id={`${listId}-${i}`}
            ref={
              i === index
                ? (element) => element?.scrollIntoView({ block: "nearest" })
                : undefined
            }
            role="option"
            aria-selected={i === index}
            onMouseMove={() => setIndex(i)}
            onClick={() => go(page.href)}
            className={cn(
              "flex cursor-default items-center justify-between rounded-md px-2.5 py-1.5 text-[13px]",
              i === index && "bg-accent text-accent-foreground"
            )}
          >
            {page.title}
            <span className="text-[11px] text-muted-foreground">
              {page.group}
            </span>
          </div>
        ))}
      </div>
      {results.length === 0 ? (
        <p
          role="status"
          className="px-4 pt-2 pb-5 text-center text-[13px] text-muted-foreground"
        >
          No pages match “{query}”.
        </p>
      ) : null}
    </>
  )
}
