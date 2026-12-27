"use client"

import * as React from "react"
import { cn } from "cn"

/** Slides new text up into place whenever `value` changes after mount. */
function SlideUpText({
  value,
  className,
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & { value: string }) {
  const [initial] = React.useState(value)
  const [changed, setChanged] = React.useState(false)
  if (!changed && value !== initial) setChanged(true)

  return (
    <span
      data-slot="slide-up-text"
      className={cn("inline-flex max-w-full min-w-0 overflow-hidden align-bottom", className)}
      {...props}
    >
      <span
        key={value}
        className={cn(
          "block min-w-0 truncate",
          changed &&
            "animate-in duration-[280ms] ease-in-out fade-in-0 slide-in-from-bottom-full motion-reduce:animate-none"
        )}
      >
        {value}
      </span>
    </span>
  )
}

export { SlideUpText }
