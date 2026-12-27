"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Collapsible } from "@base-ui/react/collapsible"
import { ChevronDownIcon, MenuIcon, PanelLeftIcon, XIcon } from "lucide-react"

import { SearchButton, SearchDialog } from "@/components/docs/search"
import { ThemeToggle } from "@/components/docs/theme-toggle"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { SidebarItem, SidebarNav } from "@/components/ui/sidebar-nav"
import { navigation, topNav, type NavGroup, type NavItem } from "@/lib/nav"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

function NavLink({ item, nested }: { item: NavItem; nested?: boolean }) {
  const pathname = usePathname()

  return (
    <SidebarItem
      render={<Link href={item.href} />}
      active={pathname === item.href}
      className={cn(
        "font-normal text-muted-foreground hover:text-foreground aria-[current=page]:font-medium",
        nested && "pl-4"
      )}
    >
      {item.title}
    </SidebarItem>
  )
}

function NavSection({ group }: { group: NavGroup }) {
  return (
    <Collapsible.Root defaultOpen className="border-t pt-3">
      <Collapsible.Trigger className="group/trigger flex w-full items-center justify-between rounded-md px-2 py-1.5 text-[13px] font-medium outline-none hover:bg-muted/75 focus-visible:ring-2 focus-visible:ring-sidebar-ring focus-visible:ring-inset">
        {group.title}
        <ChevronDownIcon className="size-3.5 -rotate-90 text-muted-foreground transition-transform duration-[120ms] group-data-panel-open/trigger:rotate-0" />
      </Collapsible.Trigger>
      <Collapsible.Panel className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none">
        <div className="flex flex-col gap-0.5 pt-1">
          {group.items.map((item) => (
            <NavLink key={item.href} item={item} nested />
          ))}
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}

function DocsNav({ onSearch }: { onSearch: () => void }) {
  return (
    <div className="flex flex-col gap-3 p-3">
      <SearchButton onClick={onSearch} />
      <SidebarNav aria-label="Docs" className="gap-3">
        <div className="flex flex-col gap-0.5">
          {topNav.map((item) => (
            <NavLink key={item.href} item={item} />
          ))}
        </div>
        {navigation.map((group) => (
          <NavSection key={group.title} group={group} />
        ))}
      </SidebarNav>
    </div>
  )
}

export function DocsShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [sidebarOpen, setSidebarOpen] = React.useState(true)
  const [searchOpen, setSearchOpen] = React.useState(false)
  const pathname = usePathname()

  // Close the mobile menu on any route change, including back and forward.
  const [lastPathname, setLastPathname] = React.useState(pathname)
  if (pathname !== lastPathname) {
    setLastPathname(pathname)
    setMenuOpen(false)
  }

  return (
    <div className="flex min-h-svh bg-content">
      <div className="sticky top-0 hidden h-svh w-12 shrink-0 border-r bg-sidebar lg:block">
        <div className="grid h-12 place-items-center border-b">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle sidebar"
            aria-expanded={sidebarOpen}
            aria-controls="docs-sidebar"
            className="aria-expanded:bg-transparent aria-expanded:hover:bg-accent"
            onClick={() => setSidebarOpen((value) => !value)}
          >
            <PanelLeftIcon />
          </Button>
        </div>
      </div>

      <aside
        id="docs-sidebar"
        className={cn(
          "sticky top-0 hidden h-svh w-60 shrink-0 flex-col border-r bg-sidebar",
          sidebarOpen && "lg:flex"
        )}
      >
        <Link
          href="/"
          className="flex h-12 shrink-0 items-center border-b px-5 text-sm font-semibold tracking-tight"
        >
          {site.name}
        </Link>
        <ScrollArea className="min-h-0 flex-1">
          <DocsNav onSearch={() => setSearchOpen(true)} />
        </ScrollArea>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-12 shrink-0 items-stretch border-b bg-background">
          <div className="flex flex-1 items-center justify-between gap-4 px-4 lg:px-5">
            <Link
              href="/"
              className={cn(
                "text-sm font-semibold tracking-tight",
                sidebarOpen && "lg:hidden"
              )}
            >
              {site.name}
            </Link>
            <a
              href={site.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="ml-auto font-mono text-[12px] text-muted-foreground transition-colors duration-[120ms] ease-out hover:text-foreground"
            >
              @{site.registryName}
            </a>
          </div>
          <div className="grid w-12 shrink-0 place-items-center border-l">
            <ThemeToggle />
          </div>
          <div className="grid w-12 shrink-0 place-items-center border-l lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? <XIcon /> : <MenuIcon />}
            </Button>
          </div>
        </header>

        {menuOpen ? (
          <div className="fixed inset-x-0 top-12 bottom-0 z-30 overflow-y-auto bg-background lg:hidden">
            <DocsNav onSearch={() => setSearchOpen(true)} />
          </div>
        ) : null}

        <div className="flex flex-1">
          <main className="min-w-0 flex-1">{children}</main>
          <div aria-hidden className="hidden w-12 shrink-0 border-l lg:block" />
        </div>
      </div>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  )
}
