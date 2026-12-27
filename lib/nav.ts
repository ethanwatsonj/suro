export type NavItem = {
  href: string
  title: string
  slug?: string
}

export type NavGroup = {
  title: string
  items: NavItem[]
}

export const componentNav: NavItem[] = [
  { href: "/components/button", title: "Button", slug: "button" },
  { href: "/components/input", title: "Input", slug: "input" },
  { href: "/components/combo-input", title: "Combo Input", slug: "combo-input" },
  { href: "/components/suggest-input", title: "Suggest Input", slug: "suggest-input" },
  { href: "/components/field", title: "Field", slug: "field" },
  { href: "/components/checkbox", title: "Checkbox", slug: "checkbox" },
  { href: "/components/switch", title: "Switch", slug: "switch" },
  { href: "/components/toggle", title: "Toggle", slug: "toggle" },
  { href: "/components/badge", title: "Badge", slug: "badge" },
  { href: "/components/card", title: "Card", slug: "card" },
  { href: "/components/tabs", title: "Tabs", slug: "tabs" },
  { href: "/components/dialog", title: "Dialog", slug: "dialog" },
  { href: "/components/dropdown-menu", title: "Dropdown Menu", slug: "dropdown-menu" },
  { href: "/components/tooltip", title: "Tooltip", slug: "tooltip" },
  { href: "/components/kbd", title: "Kbd", slug: "kbd" },
  { href: "/components/skeleton", title: "Skeleton", slug: "skeleton" },
  { href: "/components/toast", title: "Toast", slug: "toast" },
  { href: "/components/soft-control", title: "Soft Control", slug: "soft-control" },
  { href: "/components/context-menu", title: "Context Menu", slug: "context-menu" },
  { href: "/components/tag", title: "Tag", slug: "tag" },
  { href: "/components/sidebar-nav", title: "Sidebar Nav", slug: "sidebar-nav" },
  { href: "/components/resize-handle", title: "Resize Handle", slug: "resize-handle" },
  { href: "/components/inline-edit", title: "Inline Edit", slug: "inline-edit" },
  { href: "/components/shortcut-input", title: "Shortcut Input", slug: "shortcut-input" },
  { href: "/components/tool-pill", title: "Tool Pill", slug: "tool-pill" },
  { href: "/components/color-swatches", title: "Color Swatches", slug: "color-swatches" },
  { href: "/components/level-picker", title: "Level Picker", slug: "level-picker" },
  { href: "/components/alert", title: "Alert", slug: "alert" },
  { href: "/components/empty", title: "Empty", slug: "empty" },
  { href: "/components/drop-overlay", title: "Drop Overlay", slug: "drop-overlay" },
  { href: "/components/prompt-input", title: "Prompt Input", slug: "prompt-input" },
  { href: "/components/shimmer-text", title: "Shimmer Text", slug: "shimmer-text" },
  { href: "/components/slide-up-text", title: "Slide Up Text", slug: "slide-up-text" },
]

/** Links above the groups in the sidebar. */
export const topNav: NavItem[] = [
  { href: "/", title: "Home" },
  { href: "/install", title: "Installation" },
]

/** Collapsible sidebar groups. Components are listed A to Z; Home keeps its own order. */
export const navigation: NavGroup[] = [
  {
    title: "Foundations",
    items: [
      { href: "/principles", title: "Principles" },
      { href: "/colors", title: "Colors" },
      { href: "/typography", title: "Typography" },
      { href: "/materials", title: "Materials" },
      { href: "/motion", title: "Motion" },
    ],
  },
  {
    title: "Components",
    items: [...componentNav].sort((a, b) => a.title.localeCompare(b.title, "en")),
  },
]
