"use client"

import * as React from "react"
import { cn } from "cn"

/** Divider that resizes the panel on its left by drag or arrow keys. */
function ResizeHandle({
  value,
  onValueChange,
  min,
  max,
  label,
  className,
}: {
  /** Panel width in pixels. */
  value: number
  onValueChange: (value: number) => void
  min: number
  max: number
  label: string
  className?: string
}) {
  const start = React.useRef({ x: 0, value })
  const [dragging, setDragging] = React.useState(false)
  const resize = (next: number) =>
    onValueChange(Math.round(Math.min(max, Math.max(min, next))))

  return (
    <div
      role="separator"
      tabIndex={0}
      aria-orientation="vertical"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={min}
      aria-valuemax={max}
      data-slot="resize-handle"
      data-dragging={dragging || undefined}
      onPointerDown={(event) => {
        if (event.button !== 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        start.current = { x: event.clientX, value }
        setDragging(true)
      }}
      onPointerMove={(event) => {
        if (dragging) resize(start.current.value + event.clientX - start.current.x)
      }}
      onLostPointerCapture={() => setDragging(false)}
      onKeyDown={(event) => {
        const next = {
          ArrowLeft: value - 16,
          ArrowRight: value + 16,
          Home: min,
          End: max,
        }[event.key]
        if (next === undefined) return
        event.preventDefault()
        resize(next)
      }}
      className={cn(
        "group/resize relative z-2 -mr-[3px] flex w-[7px] shrink-0 cursor-col-resize touch-none justify-center outline-none select-none",
        className
      )}
    >
      <span className="h-full w-px bg-sidebar-border transition-[width] duration-[120ms] ease-in-out group-focus-visible/resize:w-[3px] group-focus-visible/resize:bg-ring group-data-dragging/resize:w-[3px]" />
    </div>
  )
}

export { ResizeHandle }
