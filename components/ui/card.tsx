import * as React from "react"
import { cn } from "cn"

function Card({
  className,
  size = "default",
  status,
  active = false,
  ...props
}: React.ComponentProps<"div"> & {
  size?: "default" | "sm"
  /** Connection state, for cards that stand for a service or account. */
  status?: "connected" | "disconnected"
  /** Marks the one card in use. */
  active?: boolean
}) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-status={status}
      data-active={active || undefined}
      className={cn(
        "group/card flex flex-col gap-3 overflow-hidden rounded-md border bg-card py-3 text-sm text-card-foreground [--card-spacing:--spacing(4)] has-[>img:first-child]:pt-0 data-[size=sm]:gap-2 data-[size=sm]:py-2 data-[size=sm]:[--card-spacing:--spacing(3)] *:[img:first-child]:rounded-t-md *:[img:last-child]:rounded-b-md",
        "data-[status=disconnected]:border-dashed data-[status=disconnected]:bg-surface data-[status=connected]:border-[color-mix(in_srgb,var(--ds-sage-600)_42%,var(--border))] data-[status=connected]:bg-[color-mix(in_srgb,var(--ds-sage-100)_55%,var(--card))] dark:data-[status=connected]:border-[color-mix(in_srgb,var(--ds-sage-500)_40%,var(--border))] dark:data-[status=connected]:bg-[color-mix(in_srgb,var(--ds-sage-1000)_48%,var(--card))]",
        "data-active:shadow-[inset_3px_0_0_var(--ds-blue-700)] data-active:not-data-status:border-ds-blue-600",
        className
      )}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-md px-(--card-spacing) has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-heading text-sm leading-snug font-semibold",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-xs font-medium text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("px-(--card-spacing)", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "flex flex-wrap items-center gap-2 px-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}
