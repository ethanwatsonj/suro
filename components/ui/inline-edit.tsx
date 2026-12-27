"use client"

import * as React from "react"
import { cn } from "cn"

/** Plain text that becomes a field when clicked. */
function InlineEdit({
  value,
  onValueChange,
  label,
  className,
}: {
  value: string
  onValueChange: (value: string) => void
  /** Names the field for screen readers, such as "File name". */
  label: string
  className?: string
}) {
  const [draft, setDraft] = React.useState<string | null>(null)
  const cancelled = React.useRef(false)
  const shared =
    "h-[27px] max-w-full min-w-0 rounded-md border px-1.5 text-left text-sm leading-[1.3] text-foreground outline-none"

  if (draft === null) {
    return (
      <button
        type="button"
        data-slot="inline-edit"
        aria-label={`${label}: ${value}. Edit`}
        onClick={() => setDraft(value)}
        className={cn(
          shared,
          "truncate border-transparent transition-colors duration-[120ms] ease-out hover:border-input hover:bg-secondary focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
          className
        )}
      >
        {value}
      </button>
    )
  }

  return (
    <input
      autoFocus
      data-slot="inline-edit"
      aria-label={label}
      spellCheck={false}
      value={draft}
      onFocus={(event) => event.currentTarget.select()}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={() => {
        const next = draft.trim()
        setDraft(null)
        if (!cancelled.current && next && next !== value) onValueChange(next)
        cancelled.current = false
      }}
      onKeyDown={(event) => {
        if (event.nativeEvent.isComposing) return
        if (event.key === "Enter") {
          event.preventDefault()
          event.currentTarget.blur()
        } else if (event.key === "Escape") {
          event.stopPropagation()
          cancelled.current = true
          event.currentTarget.blur()
        }
      }}
      className={cn(
        shared,
        "field-sizing-content border-input bg-secondary focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
    />
  )
}

export { InlineEdit }
