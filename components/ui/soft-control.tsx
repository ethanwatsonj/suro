import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"

/** Quiet labelled trigger. Pass it to a menu trigger's `render` prop. */
function SoftControl({
  label,
  value,
  size = "default",
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "value"> & {
  label?: React.ReactNode
  value?: React.ReactNode
  size?: "default" | "sm"
}) {
  return (
    <button
      type="button"
      data-slot="soft-control"
      className={cn(
        "inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-md border border-input bg-secondary text-sm text-foreground transition-colors duration-[120ms] ease-out outline-none hover:bg-accent focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40 aria-expanded:bg-accent",
        size === "sm" ? "h-6 px-2" : "h-[27px] px-2.5",
        className
      )}
      {...props}
    >
      {label ? <span className="shrink-0 text-muted-foreground">{label}</span> : null}
      {value ? <span className="min-w-0 truncate">{value}</span> : null}
      <ChevronDownIcon aria-hidden className="size-3.5 shrink-0 text-muted-foreground" />
    </button>
  )
}

export { SoftControl }
