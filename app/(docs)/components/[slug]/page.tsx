import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { CodeBlock } from "@/components/docs/code-block"
import { ComponentPreview } from "@/components/docs/component-preview"
import { DocsPage, DocsSection, DocsSubsection } from "@/components/docs/docs-page"
import {
  componentDocs,
  componentSlugs,
  type ComponentSlug,
} from "@/lib/component-docs"
import { site } from "@/lib/site"

export function generateStaticParams() {
  return componentSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const doc = componentDocs[slug as ComponentSlug]
  if (!doc) return {}
  return { title: doc.title, description: doc.description }
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const doc = componentDocs[slug as ComponentSlug]
  if (!doc) notFound()

  // The toast page documents the registry item named after its library.
  const item = slug === "toast" ? "sonner" : slug
  const install = `npx shadcn@latest add @${site.registryName}/${item}`
  // Usage snippets open with their imports, then a blank line, then the example.
  const [imports] = doc.usage.split("\n\n")

  return (
    <DocsPage
      title={doc.title}
      description={doc.description}
      sourceUrl={`${site.repoUrl}/blob/main/components/ui/${item}.tsx`}
      markdown={`# ${doc.title}

${doc.description}

## Installation

\`\`\`bash
${install}
\`\`\`

## Usage

\`\`\`tsx
${doc.usage}
\`\`\`
`}
    >
      <ComponentPreview slug={slug as ComponentSlug} code={doc.usage} />
      <DocsSection title="Installation">
        <DocsSubsection title="CLI">
          <CodeBlock code={install} />
        </DocsSubsection>
        <DocsSubsection title="Import">
          <CodeBlock code={imports} />
        </DocsSubsection>
      </DocsSection>
    </DocsPage>
  )
}
