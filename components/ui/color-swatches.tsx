"use client"

import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"
import { cn } from "cn"

const annotationColors = [
  { name: "Tomato", value: "#ff4a45" },
  { name: "Tangerine", value: "#ff8a38" },
  { name: "Gold", value: "#f0a800" },
  { name: "Sage", value: "#2ec87a" },
  { name: "Peacock", value: "#00b4d4" },
  { name: "Blue", value: "#9bcaf6" },
  { name: "Grape", value: "#9d66f0" },
  { name: "Flamingo", value: "#f04e88" },
]

/** Pick one color. `custom` adds a rainbow swatch that opens the system picker. */
function ColorSwatches({
  value,
  onValueChange,
  colors = annotationColors,
  custom = false,
  label = "Color",
  className,
}: {
  value: string
  onValueChange: (value: string) => void
  colors?: { name: string; value: string }[]
  custom?: boolean
  label?: string
  className?: string
}) {
  const isCustom = !colors.some(
    (color) => color.value.toLowerCase() === value.toLowerCase()
  )

  return (
    <div data-slot="color-swatches" className={cn("flex flex-wrap items-center gap-1.5", className)}>
      <RadioGroup
        aria-label={label}
        value={value.toLowerCase()}
        onValueChange={(next) => onValueChange(String(next))}
        className="contents"
      >
        {colors.map((color) => (
          <Radio.Root
            key={color.value}
            value={color.value.toLowerCase()}
            aria-label={color.name}
            title={color.name}
            className="grid size-7 place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring data-checked:[&>span]:ring-2"
          >
            <span
              className="size-4 rounded-full ring-foreground inset-ring-[0.5px] inset-ring-black/12"
              style={{ backgroundColor: color.value }}
            />
          </Radio.Root>
        ))}
      </RadioGroup>
      {custom ? (
        <label
          title="Custom"
          className="relative grid size-7 place-items-center rounded-full has-focus-visible:ring-2 has-focus-visible:ring-ring"
        >
          <input
            type="color"
            aria-label={`Custom ${label.toLowerCase()}`}
            value={/^#[0-9a-f]{6}$/i.test(value) ? value : "#000000"}
            onChange={(event) => onValueChange(event.target.value)}
            className="absolute inset-0 size-full cursor-pointer opacity-0"
          />
          <span
            className={cn(
              "size-4 rounded-full bg-[conic-gradient(from_90deg,var(--ds-tomato-600),var(--ds-gold-600),var(--ds-sage-600),var(--ds-blue-600),var(--ds-grape-600),var(--ds-tomato-600))] ring-foreground",
              isCustom && "ring-2"
            )}
          />
        </label>
      ) : null}
    </div>
  )
}

export { annotationColors, ColorSwatches }
