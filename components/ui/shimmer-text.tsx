import { cn } from "cn"

/** Text with a sheen moving across it while something is being generated. */
function ShimmerText({
  active = true,
  className,
  ...props
}: React.ComponentProps<"span"> & { active?: boolean }) {
  return (
    <span
      data-slot="shimmer-text"
      className={cn(
        "inline-block max-w-full min-w-0 truncate align-bottom text-muted-foreground",
        active &&
          "animate-shimmer-text bg-[linear-gradient(90deg,var(--tertiary-foreground)_35%,var(--muted-foreground)_50%,var(--tertiary-foreground)_65%)] bg-size-[300%_100%] bg-clip-text text-transparent select-none motion-reduce:animate-none motion-reduce:bg-none motion-reduce:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export { ShimmerText }
