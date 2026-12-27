"use client"

import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { cn } from "cn"

/** A few fixed steps shown as blocks, for settings like dim or blur. */
function LevelPicker({
  value,
  onValueChange,
  levels,
  label,
  className,
}: {
  value: number
  onValueChange: (value: number) => void
  levels: { value: number; label: string }[]
  label: string
  className?: string
}) {
  return (
    <RadioGroup
      data-slot="level-picker"
      aria-label={label}
      value={value}
      onValueChange={(next) => onValueChange(Number(next))}
      className={cn("grid h-5 w-full auto-cols-fr grid-flow-col gap-1", className)}
    >
      {levels.map((level) => (
        <Radio.Root
          key={level.value}
          value={level.value}
          aria-label={level.label}
          title={level.label}
          className="bg-[color-mix(in_srgb,var(--foreground)_16%,var(--surface))] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 data-checked:bg-interactive"
        />
      ))}
    </RadioGroup>
  )
}

export { LevelPicker }
