"use client"

import { Toolbar } from "@base-ui/react/toolbar"
import { cn } from "cn"

/** Floating toolbar. Give it an aria-label. */
function ToolPill({ className, ...props }: Toolbar.Root.Props) {
  return (
    <Toolbar.Root
      data-slot="tool-pill"
      className={cn(
        "inline-flex max-w-full items-center gap-0.5 rounded-lg bg-surface p-1.5 text-foreground shadow-panel",
        className
      )}
      {...props}
    />
  )
}

function ToolPillButton({
  active = false,
  className,
  ...props
}: Toolbar.Button.Props & { active?: boolean }) {
  return (
    <Toolbar.Button
      data-slot="tool-pill-button"
      aria-pressed={active}
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-md text-[15px] font-medium outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-35 aria-pressed:bg-tooltip aria-pressed:text-white dark:aria-pressed:bg-ds-neutral-700 [&_svg:not([class*='size-'])]:size-[15px]",
        className
      )}
      {...props}
    />
  )
}

function ToolPillSeparator({ className, ...props }: Toolbar.Separator.Props) {
  return (
    <Toolbar.Separator
      data-slot="tool-pill-separator"
      className={cn("mx-1 h-5 w-px shrink-0 bg-foreground/12", className)}
      {...props}
    />
  )
}

export { ToolPill, ToolPillButton, ToolPillSeparator }
