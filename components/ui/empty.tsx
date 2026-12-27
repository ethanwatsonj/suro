import { cn } from "cn"

/** Centred empty state: optional icon, title, one line of help, one action. */
function Empty({
  icon,
  title,
  description,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  icon?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <div
      data-slot="empty"
      className={cn(
        "flex h-full flex-col items-center justify-center gap-3 p-6 text-center",
        className
      )}
      {...props}
    >
      {icon ? <div className="text-muted-foreground [&>svg]:size-6">{icon}</div> : null}
      <h2 className="text-lg leading-tight font-semibold text-foreground">{title}</h2>
      {description ? (
        <p className="max-w-[280px] text-[13px] text-muted-foreground">{description}</p>
      ) : null}
      {children}
    </div>
  )
}

export { Empty }
