"use client"

import * as React from "react"
import { Collapsible } from "@base-ui/react/collapsible"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"
import { ChevronRightIcon } from "lucide-react"

const row =
  "text-[13px] leading-[1.3] text-sidebar-foreground transition-colors duration-[120ms] ease-out"
const focus =
  "outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:ring-inset"

function SidebarNav({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="sidebar-nav"
      className={cn("flex w-full flex-col gap-0.5", className)}
      {...props}
    />
  )
}

/** One row. Use `render` to make it a link. */
function SidebarItem({
  icon,
  badge,
  active = false,
  nested = false,
  className,
  children,
  render,
  ...props
}: useRender.ComponentProps<"button"> & {
  icon?: React.ReactNode
  badge?: React.ReactNode
  active?: boolean
  nested?: boolean
}) {
  return useRender({
    defaultTagName: "button",
    render,
    props: mergeProps<"button">(
      {
        type: render ? undefined : "button",
        "aria-current": active ? "page" : undefined,
        className: cn(
          row,
          focus,
          "group/sidebar-item flex w-full min-w-0 items-center gap-2 rounded-md px-2 py-1.5 text-left font-medium hover:bg-muted/75 disabled:pointer-events-none disabled:opacity-65 aria-[current=page]:bg-sidebar-accent aria-[current=page]:text-sidebar-accent-foreground",
          nested && "py-[5px] pl-8 font-normal text-muted-foreground",
          className
        ),
        children: (
          <>
            {icon ? (
              <span aria-hidden className="grid size-4 shrink-0 place-items-center text-muted-foreground group-aria-[current=page]/sidebar-item:text-current [&>svg]:size-[15px]">
                {icon}
              </span>
            ) : null}
            <span className="min-w-0 flex-1 truncate">{children}</span>
            {badge ? (
              <span className="shrink-0 text-[11px] font-medium text-muted-foreground tabular-nums">
                {badge}
              </span>
            ) : null}
          </>
        ),
      },
      props
    ),
    state: { slot: "sidebar-item" },
  })
}

/** Folder row. The chevron opens it; the name runs `onSelect`, or toggles. */
function SidebarGroup({
  label,
  defaultOpen = false,
  active = false,
  onSelect,
  children,
}: {
  label: string
  defaultOpen?: boolean
  active?: boolean
  onSelect?: () => void
  children: React.ReactNode
}) {
  const [open, setOpen] = React.useState(defaultOpen)

  return (
    <Collapsible.Root data-slot="sidebar-group" open={open} onOpenChange={setOpen}>
      <div
        className={cn(
          row,
          "flex items-stretch rounded-sm font-medium hover:bg-muted/75",
          active && "bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent"
        )}
      >
        <Collapsible.Trigger
          aria-label={`${open ? "Collapse" : "Expand"} ${label}`}
          className={cn(focus, "grid w-8 shrink-0 place-items-center rounded-sm text-muted-foreground hover:text-sidebar-foreground")}
        >
          <ChevronRightIcon className={cn("size-3.5 transition-transform duration-[120ms]", open && "rotate-90")} />
        </Collapsible.Trigger>
        <button
          type="button"
          onClick={() => (onSelect ? onSelect() : setOpen((current) => !current))}
          className={cn(focus, "min-w-0 flex-1 truncate rounded-sm py-[5px] pr-2 text-left")}
        >
          {label}
        </button>
      </div>
      <Collapsible.Panel className="h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0 motion-reduce:transition-none">
        <div className="flex flex-col gap-0.5 pt-0.5">{children}</div>
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}

/** Blue dot for something new or needing attention. */
function SidebarDot({ label, className }: { label: string; className?: string }) {
  return (
    <span className={cn("block size-[7px] rounded-full bg-ds-blue-600", className)}>
      <span className="sr-only">{label}</span>
    </span>
  )
}

export { SidebarDot, SidebarGroup, SidebarItem, SidebarNav }
