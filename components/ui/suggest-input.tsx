"use client"

import * as React from "react"
import { cn } from "cn"

type SuggestInputProps = Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "type"
> & {
  value: string
  /** Called on Enter, on blur, and when the suggestion is accepted. */
  onValueChange: (value: string) => void
  /** Offered in a bar under the field until the text matches it. */
  suggestion?: string
  suggestionLabel?: string
}

/** Name field with a one-click suggestion attached underneath. */
function SuggestInput({
  value,
  onValueChange,
  suggestion = "",
  suggestionLabel = "Suggested",
  className,
  readOnly,
  disabled,
  onFocus,
  onBlur,
  onKeyDown,
  ...props
}: SuggestInputProps) {
  const cancelled = React.useRef(false)
  // null while the field is not being edited, so the committed value shows.
  const [draft, setDraft] = React.useState<string | null>(null)
  const text = draft ?? value
  const blocked = Boolean(readOnly || disabled)
  const offer = suggestion.trim()
  const showsOffer =
    !blocked && offer !== "" && offer.toLowerCase() !== text.trim().toLowerCase()

  return (
    <div
      data-slot="suggest-input"
      className={cn(
        "relative flex h-[27px] min-w-0 flex-1 items-center rounded-md border border-input bg-secondary px-1.5 text-sm text-foreground transition-colors duration-[120ms] ease-out focus-within:bg-accent hover:bg-accent has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50",
        showsOffer && "z-3 rounded-b-none",
        disabled && "pointer-events-none opacity-40",
        className
      )}
    >
      <input
        data-slot="suggest-input-field"
        type="text"
        autoComplete="off"
        spellCheck={false}
        {...props}
        value={text}
        readOnly={readOnly}
        disabled={disabled}
        className="w-full min-w-0 truncate bg-transparent leading-[1.3] outline-none placeholder:text-tertiary-foreground"
        onFocus={(event) => {
          onFocus?.(event)
          if (blocked) return
          const input = event.currentTarget
          setDraft(value)
          requestAnimationFrame(() => input.select())
        }}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={(event) => {
          onBlur?.(event)
          const next = text.trim()
          setDraft(null)
          if (cancelled.current) {
            cancelled.current = false
            return
          }
          if (!blocked && next !== "" && next !== value) onValueChange(next)
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          if (event.defaultPrevented || event.nativeEvent.isComposing) return
          if (event.key === "Enter") {
            event.preventDefault()
            event.currentTarget.blur()
          } else if (event.key === "Escape") {
            event.stopPropagation()
            cancelled.current = true
            event.currentTarget.blur()
          }
        }}
      />
      {showsOffer ? (
        <div className="absolute top-full -right-px -left-px flex h-[29px] min-w-0 animate-in items-center gap-1.5 rounded-b-md border border-input bg-secondary px-1.5 shadow-subtle duration-[280ms] fade-in-0 slide-in-from-top-2.5 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none">
          <span className="shrink-0 text-xs text-tertiary-foreground">
            {suggestionLabel}
          </span>
          <button
            type="button"
            title={`Use ${offer}`}
            className="min-w-0 truncate rounded-sm border border-input bg-white px-1.5 text-left leading-5 outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring dark:bg-ds-neutral-900 dark:hover:bg-ds-neutral-800"
            // Keep focus in the field, so its blur does not save the old draft first.
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => {
              setDraft((current) => (current === null ? null : offer))
              onValueChange(offer)
            }}
          >
            {offer}
          </button>
        </div>
      ) : null}
    </div>
  )
}

export { SuggestInput }
