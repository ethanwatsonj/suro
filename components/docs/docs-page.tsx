import { Children, isValidElement, type ReactNode } from "react"

import { CopyPageButton } from "@/components/docs/copy-page-button"
import {
  TableOfContents,
  type TocItem,
} from "@/components/docs/table-of-contents"

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

/** Reads titles from the DocsSection and DocsSubsection elements passed as direct children. */
function collectToc(children: ReactNode, parentId?: string): TocItem[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement<{ title: string; children?: ReactNode }>(child))
      return []
    if (child.type === DocsSection) {
      const id = slugify(child.props.title)
      return [
        { id, title: child.props.title, nested: false },
        ...collectToc(child.props.children, id),
      ]
    }
    if (child.type === DocsSubsection && parentId) {
      return [
        {
          id: slugify(child.props.title),
          title: child.props.title,
          nested: true,
        },
      ]
    }
    return []
  })
}

export function DocsPage({
  title,
  description,
  sourceUrl,
  markdown,
  children,
}: {
  title: string
  description: string
  sourceUrl?: string
  /** Shows a Copy page button that copies this text. */
  markdown?: string
  children: ReactNode
}) {
  const toc = collectToc(children)

  return (
    <article>
      <header className="border-b px-6 py-10 lg:px-12">
        <div className="flex items-start justify-between gap-6">
          <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
          {markdown ? <CopyPageButton text={markdown} /> : null}
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
          {description}
        </p>
        {sourceUrl ? (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-[13px] text-interactive underline-offset-4 hover:underline dark:text-ds-blue-600"
          >
            View source on GitHub
          </a>
        ) : null}
      </header>
      <div className="flex justify-between gap-16 px-6 py-10 lg:px-12">
        <div className="flex max-w-3xl min-w-0 flex-1 flex-col gap-12">
          {children}
        </div>
        {toc.length > 0 ? (
          <aside className="hidden w-48 shrink-0 xl:block">
            <TableOfContents items={toc} />
          </aside>
        ) : null}
      </div>
    </article>
  )
}

export function DocsSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section id={slugify(title)} className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  )
}

export function DocsSubsection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section id={slugify(title)} className="flex scroll-mt-20 flex-col gap-3">
      <h3 className="text-sm font-semibold">{title}</h3>
      {children}
    </section>
  )
}
