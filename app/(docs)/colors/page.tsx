import type { Metadata } from "next"

import { ColorScales, TintLegend } from "@/components/docs/color-scale"
import { DocsPage, DocsSection } from "@/components/docs/docs-page"
import { gradients, semantics } from "@/lib/tokens"

export const metadata: Metadata = {
  title: "Colors",
}

export default function ColorsPage() {
  return (
    <DocsPage
      title="Colors"
      description="Nine scales, ten steps each. Pick a step by job, not by eye. Neutral replaces gray. Primary buttons are blue 600. Switches, checkboxes, and links are blue 700."
    >
      <DocsSection title="Step jobs">
        <TintLegend />
      </DocsSection>
      <DocsSection title="Scales">
        <p className="text-[13px] text-muted-foreground">
          Click a swatch to copy its hex. CSS variables are{" "}
          <code className="font-mono text-foreground">--ds-{"{scale}"}-{"{step}"}</code>.
        </p>
        <ColorScales />
      </DocsSection>
      <DocsSection title="Semantics">
        <p className="text-[13px] text-muted-foreground">
          Each token next to the grabbit-desktop variable it comes from.
        </p>
        <div className="grid gap-x-6 sm:grid-cols-2">
          {semantics.map((item) => (
            <div key={item.token} className="flex items-center gap-3 border-b py-2 text-[13px]">
              <span
                className="size-6 shrink-0 rounded-md border"
                style={{ backgroundColor: `var(--${item.token})` }}
              />
              <span className="font-medium">{item.name}</span>
              <span className="ml-auto text-right font-mono text-[11px] text-muted-foreground">
                {item.token}
                <br />
                {item.grabbit}
              </span>
            </div>
          ))}
        </div>
      </DocsSection>
      <DocsSection title="Recording gradients">
        <div className="grid gap-3 sm:grid-cols-3">
          {gradients.map((gradient) => (
            <div key={gradient.name} className="flex flex-col gap-2">
              <div
                className="h-20 rounded-xl"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${gradient.from}, ${gradient.to})`,
                }}
              />
              <div className="flex items-baseline justify-between text-[13px]">
                <span className="font-medium">{gradient.name}</span>
                <span className="font-mono text-muted-foreground">
                  {gradient.from} → {gradient.to}
                </span>
              </div>
            </div>
          ))}
        </div>
      </DocsSection>
    </DocsPage>
  )
}
