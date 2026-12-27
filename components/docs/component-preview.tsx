"use client"

import { CodeBlock } from "@/components/docs/code-block"
import { previews } from "@/components/docs/previews"
import type { ComponentSlug } from "@/lib/component-docs"

/** Live demo with its code flush underneath. */
export function ComponentPreview({
  slug,
  code,
}: {
  slug: ComponentSlug
  code: string
}) {
  return (
    <div className="overflow-hidden rounded-xl border">
      <div className="flex min-h-40 items-center justify-center border-b bg-card p-8">
        {previews[slug]}
      </div>
      <CodeBlock code={code} attached />
    </div>
  )
}
