"use client"

import * as React from "react"
import { cn } from "cn"

import { Kbd, KbdGroup } from "@/components/ui/kbd"

const named: Record<string, string> = {
  ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→",
  Space: "Space", Enter: "↩", Tab: "⇥", Backspace: "⌫", Delete: "⌦",
  Minus: "-", Equal: "=", BracketLeft: "[", BracketRight: "]",
  Backslash: "\\", Semicolon: ";", Quote: "'", Comma: ",", Period: ".",
  Slash: "/", Backquote: "`",
}

// Read the physical key, since Option and Shift change what event.key reports.
function keyName(code: string) {
  if (/^Key[A-Z]$/.test(code)) return code.slice(3)
  if (/^Digit\d$/.test(code)) return code.slice(5)
  if (/^F\d{1,2}$/.test(code)) return code
  return named[code]
}

/** Shows a shortcut as keys. Click it, then press the new combination. */
function ShortcutInput({
  value,
  onValueChange,
  label,
  className,
}: {
  /** Keys in order, such as ["⇧", "⌘", "3"]. Empty means unset. */
  value: string[]
  onValueChange: (value: string[]) => void
  /** Names the action for screen readers, such as "Grab screen". */
  label: string
  className?: string
}) {
  const [recording, setRecording] = React.useState(false)

  return (
    <button
      type="button"
      data-slot="shortcut-input"
      aria-label={
        recording
          ? `${label}: press the new shortcut`
          : `${label}: ${value.join(" ") || "none"}. Change shortcut`
      }
      onClick={() => setRecording((current) => !current)}
      onBlur={() => setRecording(false)}
      onKeyDown={(event) => {
        if (!recording) return
        const modified = event.metaKey || event.ctrlKey || event.altKey
        // Plain Tab still moves focus, so recording never traps the keyboard.
        if (event.code === "Tab" && !modified) return
        event.preventDefault()
        event.stopPropagation()
        if (event.code === "Escape") {
          setRecording(false)
          return
        }
        if (!modified && !event.shiftKey && (event.code === "Backspace" || event.code === "Delete")) {
          onValueChange([])
          setRecording(false)
          return
        }
        const key = keyName(event.code)
        if (!key || (!modified && !/^F\d/.test(key))) return
        onValueChange([
          ...(event.ctrlKey ? ["⌃"] : []),
          ...(event.altKey ? ["⌥"] : []),
          ...(event.shiftKey ? ["⇧"] : []),
          ...(event.metaKey ? ["⌘"] : []),
          key,
        ])
        setRecording(false)
      }}
      // Space activates a button on keyup, which would restart recording.
      onKeyUp={(event) => {
        if (event.code === "Space" && recording) event.preventDefault()
      }}
      className={cn(
        "inline-flex min-h-7 min-w-[88px] items-center justify-end rounded-sm border-[0.5px] border-transparent px-1.5 py-0.5 text-sm outline-none hover:border-border hover:bg-surface focus-visible:ring-2 focus-visible:ring-ring",
        recording && "border-foreground bg-surface",
        !recording && value.length === 0 && "opacity-70",
        className
      )}
    >
      {recording ? (
        <span className="text-muted-foreground">Press keys…</span>
      ) : value.length > 0 ? (
        <KbdGroup className="gap-[3px]">
          {value.map((key) => (
            <Kbd key={key}>{key}</Kbd>
          ))}
        </KbdGroup>
      ) : (
        <span className="text-muted-foreground">None</span>
      )}
    </button>
  )
}

export { ShortcutInput }
