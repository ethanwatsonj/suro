import type { Metadata } from "next"

import { DocsPage, DocsSection } from "@/components/docs/docs-page"
import { elevations, radii, spacing } from "@/lib/tokens"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Materials",
}

export default function MaterialsPage() {
  return (
    <DocsPage
      title="Materials"
      description="Radius, spacing, and elevation are named presets. Map every corner and gap to one of these — never a one-off."
    >
      <DocsSection title="Radius">
        <div className="grid gap-3 sm:grid-cols-3">
          {radii.map((item) => (
            <div key={item.name} className="flex flex-col gap-3 rounded-xl border bg-card p-4">
              <div
                className="size-16 bg-primary/40 ring-1 ring-primary"
                style={{ borderRadius: item.px }}
              />
              <div>
                <p className="text-sm font-medium">
                  {item.name}
                  <span className="ml-2 font-mono text-[12px] text-muted-foreground">
                    {item.px}px
                  </span>
                </p>
                <p className="mt-1 text-[13px] text-muted-foreground">{item.use}</p>
              </div>
            </div>
          ))}
        </div>
      </DocsSection>

      <DocsSection title="Spacing">
        <div className="flex flex-col overflow-hidden rounded-xl border">
          {spacing.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-4 border-b px-4 py-3 last:border-b-0"
            >
              <span className="w-10 font-mono text-[12px] text-muted-foreground">
                {item.name}
              </span>
              <div className="h-2 bg-interactive" style={{ width: item.px }} />
              <span className="ml-auto font-mono text-[12px] text-muted-foreground">
                {item.px}px
              </span>
            </div>
          ))}
        </div>
      </DocsSection>

      <DocsSection title="Elevation">
        <div className="grid gap-4 sm:grid-cols-2">
          {elevations.map((item) => (
            <div key={item.name} className={cn("rounded-lg border bg-surface p-6", item.className)}>
              <p className="text-sm font-medium">{item.name}</p>
              <p className="mt-1 text-[13px] text-muted-foreground">
                {item.use} {item.spec}.
              </p>
            </div>
          ))}
        </div>
      </DocsSection>
    </DocsPage>
  )
}
