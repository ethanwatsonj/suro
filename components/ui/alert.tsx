import { cn } from "cn"
import { TriangleAlertIcon, XIcon } from "lucide-react"

/** Inline warning banner with room for actions on the right. */
function Alert({
  icon = <TriangleAlertIcon />,
  actions,
  onDismiss,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  icon?: React.ReactNode
  actions?: React.ReactNode
  onDismiss?: () => void
}) {
  return (
    <div
      role="status"
      data-slot="alert"
      className={cn(
        "flex w-full items-center gap-2 rounded-md border border-[color-mix(in_srgb,var(--ds-tangerine-500)_55%,var(--border))] bg-[color-mix(in_srgb,var(--ds-tangerine-100)_40%,var(--surface))] py-2 pr-2.5 pl-3 text-[13px] leading-[1.35] text-warning-foreground dark:border-[color-mix(in_srgb,var(--ds-tangerine-500)_45%,var(--border))] dark:bg-[color-mix(in_srgb,var(--ds-tangerine-1000)_40%,var(--surface))]",
        className
      )}
      {...props}
    >
      <span aria-hidden className="shrink-0 text-warning-dot [&>svg]:size-[15px]">
        {icon}
      </span>
      <div className="min-w-0 flex-1 [&_strong]:font-semibold">{children}</div>
      {actions || onDismiss ? (
        <div className="flex shrink-0 items-center gap-1.5">
          {actions}
          {onDismiss ? (
            <button
              type="button"
              aria-label="Dismiss"
              onClick={onDismiss}
              className="grid size-6 place-items-center rounded-sm opacity-70 outline-none hover:bg-warning-foreground/10 hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring"
            >
              <XIcon className="size-3.5" />
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

export { Alert }
