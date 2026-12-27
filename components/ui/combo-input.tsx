"use client"

import * as React from "react"
import { cn } from "cn"
import { BanIcon, CheckIcon, ChevronDownIcon, PlusIcon } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ShimmerText } from "@/components/ui/shimmer-text"

function sameLabel(a: string, b: string) {
  return a.trim().toLowerCase() === b.trim().toLowerCase()
}

type ComboInputProps = Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "onChange" | "type"
> & {
  /** Committed value. An empty string means nothing is selected. */
  value: string
  /** Called on Enter, on blur, and when a menu row is picked. */
  onValueChange: (value: string) => void
  options: string[]
  /** Shown first in the menu with a Suggested badge. */
  suggestions?: string[]
  /** Leading icon, repeated on every menu row. */
  icon?: React.ReactNode
  /** Adds an empty row to the menu and lets the field be cleared. */
  onClear?: () => void
  /** Adds a create row to the end of the menu. */
  onCreate?: () => void
  createLabel?: string
  menuLabel?: string
  loading?: boolean
  fullWidth?: boolean
}

/** Editable value on the left, menu of options behind the chevron. */
function ComboInput({
  value,
  onValueChange,
  options,
  suggestions = [],
  icon,
  onClear,
  onCreate,
  createLabel = "Custom…",
  menuLabel = "Show options",
  loading = false,
  fullWidth = false,
  readOnly = false,
  disabled = false,
  placeholder = "None",
  className,
  style,
  onFocus,
  onBlur,
  onKeyDown,
  ...props
}: ComboInputProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const cancelled = React.useRef(false)
  // null while the field is not being edited, so the committed value shows.
  const [draft, setDraft] = React.useState<string | null>(null)
  const blocked = readOnly || disabled || loading
  const text = draft ?? value

  const suggested = suggestions.filter(
    (name, index) =>
      name.trim() !== "" &&
      suggestions.findIndex((other) => sameLabel(other, name)) === index
  )
  const rest = options.filter(
    (name) => !suggested.some((other) => sameLabel(other, name))
  )
  const canClear = Boolean(onClear) && value !== ""
  const hasRows = suggested.length > 0 || rest.length > 0

  function commit() {
    const next = text.trim()
    setDraft(null)
    if (next === "" || sameLabel(next, placeholder)) {
      if (canClear) onClear?.()
      return
    }
    if (!sameLabel(next, value)) onValueChange(next)
  }

  function row(name: string, badge?: string) {
    const selected = sameLabel(name, value)
    return (
      <DropdownMenuItem
        key={name}
        className={cn(selected && "bg-secondary")}
        onClick={() => onValueChange(name)}
      >
        {icon}
        <span className="min-w-0 flex-1 truncate">{name}</span>
        {badge ? (
          <span className="shrink-0 rounded-full bg-accent px-1.5 py-px text-[10px] leading-[1.4] font-medium text-muted-foreground">
            {badge}
          </span>
        ) : null}
        {selected ? (
          <>
            <CheckIcon className="size-3.5 text-muted-foreground" />
            <span className="sr-only">Selected</span>
          </>
        ) : null}
      </DropdownMenuItem>
    )
  }

  return (
    <div
      ref={rootRef}
      data-slot="combo-input"
      data-blocked={blocked || undefined}
      aria-busy={loading || undefined}
      className={cn(
        "group/combo-input inline-flex h-[27px] max-w-full min-w-0 items-stretch rounded-md border border-input bg-secondary text-sm text-foreground transition-colors duration-[120ms] ease-out has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50 has-[input[aria-invalid=true]]:border-destructive",
        fullWidth && "flex w-full",
        disabled && "opacity-40",
        className
      )}
    >
      <label className="flex min-w-0 flex-1 cursor-text items-center gap-1 rounded-l-[3px] px-1.5 transition-colors duration-[120ms] ease-out group-data-blocked/combo-input:cursor-default group-data-blocked/combo-input:text-muted-foreground group-not-data-blocked/combo-input:focus-within:bg-accent group-not-data-blocked/combo-input:hover:bg-accent [&>svg]:size-4 [&>svg]:shrink-0">
        {icon}
        {loading ? (
          <ShimmerText className="min-w-[88px]">{value || placeholder}</ShimmerText>
        ) : (
          <input
            data-slot="combo-input-field"
            type="text"
            autoComplete="off"
            spellCheck={false}
            {...props}
            value={text}
            placeholder={placeholder}
            readOnly={readOnly}
            disabled={disabled}
            style={
              fullWidth
                ? style
                : {
                    width: `clamp(88px, ${Math.max(text.length, value.length, placeholder.length) + 1}ch, 200px)`,
                    ...style,
                  }
            }
            className={cn(
              "min-w-0 cursor-[inherit] truncate bg-transparent leading-[1.3] outline-none placeholder:text-tertiary-foreground",
              fullWidth && "w-full flex-1"
            )}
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
              if (blocked || cancelled.current) {
                cancelled.current = false
                setDraft(null)
                return
              }
              commit()
            }}
            onKeyDown={(event) => {
              onKeyDown?.(event)
              if (event.defaultPrevented || event.nativeEvent.isComposing || blocked) return
              if (event.key === "Enter") {
                event.preventDefault()
                event.currentTarget.blur()
              } else if (event.key === "Escape") {
                // Keep Escape from also closing a surrounding dialog.
                event.stopPropagation()
                cancelled.current = true
                event.currentTarget.blur()
              }
            }}
          />
        )}
      </label>
      <span aria-hidden className="w-px shrink-0 bg-input" />
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={menuLabel}
          disabled={blocked}
          className="grid w-7 shrink-0 place-items-center rounded-r-[3px] text-muted-foreground transition-colors duration-[120ms] ease-out outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset disabled:pointer-events-none data-popup-open:bg-accent"
        >
          <ChevronDownIcon className="size-3.5" />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          anchor={rootRef}
          sideOffset={4}
          className="max-h-[min(320px,var(--available-height))] w-max max-w-[280px]"
        >
          {suggested.map((name) => row(name, "Suggested"))}
          {suggested.length > 0 && rest.length > 0 ? <DropdownMenuSeparator /> : null}
          {rest.map((name) => row(name))}
          {hasRows && (canClear || onCreate) ? <DropdownMenuSeparator /> : null}
          {canClear ? (
            <DropdownMenuItem onClick={() => onClear?.()}>
              <BanIcon />
              {placeholder}
            </DropdownMenuItem>
          ) : null}
          {onCreate ? (
            <DropdownMenuItem onClick={() => onCreate()}>
              <PlusIcon />
              {createLabel}
            </DropdownMenuItem>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export { ComboInput }
