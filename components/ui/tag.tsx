import { cn } from "cn"
import { XIcon } from "lucide-react"

/** Bordered pill with an optional kind label and remove button. */
function Tag({
  kind,
  onRemove,
  removeLabel = "Remove",
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  kind?: React.ReactNode
  onRemove?: () => void
  removeLabel?: string
}) {
  return (
    <span
      data-slot="tag"
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border border-input bg-secondary px-2 py-1 text-[13px] leading-tight text-foreground",
        className
      )}
      {...props}
    >
      {kind ? <span className="text-tertiary-foreground">{kind}</span> : null}
      <span>{children}</span>
      {onRemove ? (
        <button
          type="button"
          aria-label={removeLabel}
          onClick={onRemove}
          className="-mr-0.5 rounded-sm p-0.5 text-tertiary-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <XIcon className="size-3" />
        </button>
      ) : null}
    </span>
  )
}

/** Flat label and value pair for read-only metadata. */
function MetaChip({
  label,
  className,
  children,
  ...props
}: React.ComponentProps<"span"> & { label: React.ReactNode }) {
  return (
    <span
      data-slot="meta-chip"
      className={cn(
        "inline-flex items-center gap-1 rounded-sm bg-muted px-2 py-[3px] text-[13px] leading-tight",
        className
      )}
      {...props}
    >
      <span className="text-tertiary-foreground">{label}</span>
      <span className="text-muted-foreground">{children}</span>
    </span>
  )
}

export { MetaChip, Tag }
