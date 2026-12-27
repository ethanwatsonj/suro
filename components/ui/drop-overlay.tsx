import { cn } from "cn"

/** Covers its positioned parent while files are dragged over it. */
function DropOverlay({
  icon,
  title,
  hint,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  icon?: React.ReactNode
  title: React.ReactNode
  hint?: React.ReactNode
}) {
  return (
    <div
      data-slot="drop-overlay"
      className={cn(
        "pointer-events-none absolute inset-3 z-30 flex flex-col items-center justify-center gap-1 rounded-lg border-[1.5px] border-dashed border-interactive/55 bg-[color-mix(in_srgb,var(--interactive)_8%,color-mix(in_srgb,var(--background)_86%,transparent))] text-center backdrop-blur-xs",
        className
      )}
      {...props}
    >
      {icon ? <div className="text-interactive dark:text-ds-blue-600 [&>svg]:size-5">{icon}</div> : null}
      <p className="text-sm font-medium text-foreground">{title}</p>
      {hint ? <p className="text-[13px] text-muted-foreground">{hint}</p> : null}
    </div>
  )
}

export { DropOverlay }
