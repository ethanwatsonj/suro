export const componentDocs = {
  button: {
    title: "Button",
    description:
      "Primary is light blue with dark text, for the one action that matters. Secondary, the soft bordered fill, is the everyday button. Solid is the neutral confirm.",
    usage: `import { Button } from "@/components/ui/button"

<Button>Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="solid">Accept</Button>`,
  },
  input: {
    title: "Input",
    description: "Compact 32px fields on the soft control fill. Same 4px radius as buttons.",
    usage: `import { Input } from "@/components/ui/input"

<Input placeholder="Email address" />`,
  },
  "combo-input": {
    title: "Combo Input",
    description:
      "Grabbit's project picker. Type a value, or open the menu from the chevron. Enter or blur saves, Escape reverts. Suggested values come first.",
    usage: `import { FolderIcon } from "lucide-react"
import { ComboInput } from "@/components/ui/combo-input"

<ComboInput
  aria-label="Project"
  icon={<FolderIcon />}
  value={project}
  onValueChange={setProject}
  options={["Apple", "Grabbit", "Autumn"]}
  suggestions={["Grabbit"]}
  onClear={() => setProject("")}
  onCreate={createProject}
/>`,
  },
  "suggest-input": {
    title: "Suggest Input",
    description:
      "Grabbit's file name field. The suggestion hangs underneath and one click accepts it. Nothing changes until then.",
    usage: `import { SuggestInput } from "@/components/ui/suggest-input"

<SuggestInput
  aria-label="File name"
  value={name}
  onValueChange={setName}
  suggestion="Autumn Scene"
/>`,
  },
  field: {
    title: "Field",
    description:
      "Forms are FieldGroup + Field, never ad-hoc stacks. Labels sit above, descriptions below.",
    usage: `import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"

<FieldGroup>
  <Field>
    <FieldLabel htmlFor="email">Email</FieldLabel>
    <Input id="email" />
  </Field>
</FieldGroup>`,
  },
  checkbox: {
    title: "Checkbox",
    description: "A 14px box. Checked state is the darker interactive blue. Pair with Field for label hit area.",
    usage: `import { Checkbox } from "@/components/ui/checkbox"

<Checkbox id="digest" />`,
  },
  switch: {
    title: "Switch",
    description: "Binary preference. Default on only when the product can stand behind it.",
    usage: `import { Switch } from "@/components/ui/switch"

<Switch />`,
  },
  toggle: {
    title: "Toggle",
    description: "Pressed state is a neutral fill, not primary. Color is punctuation.",
    usage: `import { Toggle } from "@/components/ui/toggle"

<Toggle>Quiet</Toggle>`,
  },
  badge: {
    title: "Badge",
    description: "Metadata chips are secondary. Connection states use success, info, warning, and off, each with a dot.",
    usage: `import { Badge } from "@/components/ui/badge"

<Badge variant="secondary">Tidied</Badge>
<Badge variant="success">Connected</Badge>`,
  },
  card: {
    title: "Card",
    description:
      "Content surfaces lean Notion: quiet fill, full composition, primary only on the main action. Set status for a connected or disconnected service, and active for the one in use.",
    usage: `import {
  Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter,
} from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Body</CardContent>
  <CardFooter>
    <Button>Continue</Button>
  </CardFooter>
</Card>`,
  },
  tabs: {
    title: "Tabs",
    description: "A segmented control. Triggers always live in TabsList. Use for peer views, not hierarchy.",
    usage: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

<Tabs defaultValue="one">
  <TabsList>
    <TabsTrigger value="one">One</TabsTrigger>
  </TabsList>
  <TabsContent value="one">…</TabsContent>
</Tabs>`,
  },
  dialog: {
    title: "Dialog",
    description:
      "Always a title. Primary action on the right. 6px radius, 24px padding, 40% neutral backdrop.",
    usage: `import {
  Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger render={<Button />}>Open</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
      <DialogDescription>Context</DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>`,
  },
  "dropdown-menu": {
    title: "Dropdown Menu",
    description:
      "Soft menus: 6px radius, double shadow, 100ms hover. Items stay in a Group.",
    usage: `import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuGroup, DropdownMenuItem,
} from "@/components/ui/dropdown-menu"

<DropdownMenu>
  <DropdownMenuTrigger render={<Button />}>Open</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuGroup>
      <DropdownMenuItem>Item</DropdownMenuItem>
    </DropdownMenuGroup>
  </DropdownMenuContent>
</DropdownMenu>`,
  },
  tooltip: {
    title: "Tooltip",
    description: "A dark neutral label for icon-only chrome and overflow. Never duplicate visible text.",
    usage: `import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"

<Tooltip>
  <TooltipTrigger render={<Button />}>Hover</TooltipTrigger>
  <TooltipContent>Label</TooltipContent>
</Tooltip>`,
  },
  kbd: {
    title: "Kbd",
    description: "Keyboard is a first-class surface. Document shortcuts in the UI that uses them.",
    usage: `import { Kbd, KbdGroup } from "@/components/ui/kbd"

<KbdGroup>
  <Kbd>⌘</Kbd>
  <Kbd>K</Kbd>
</KbdGroup>`,
  },
  skeleton: {
    title: "Skeleton",
    description: "Loading placeholders follow content shape. No custom pulse divs.",
    usage: `import { Skeleton } from "@/components/ui/skeleton"

<Skeleton className="h-4 w-24" />`,
  },
  toast: {
    title: "Toast",
    description:
      "Quiet confirmation on a floating panel. Prefer a verb that already happened.",
    usage: `import { toast } from "sonner"

toast("Capture saved", { description: "Copied to clipboard." })`,
  },
  "soft-control": {
    title: "Soft Control",
    description:
      "The quiet labelled trigger behind Group by and Sort. Use it to open a dropdown menu. The small size lines up with icon buttons.",
    usage: `import { SoftControl } from "@/components/ui/soft-control"

<DropdownMenuTrigger
  render={<SoftControl label="Group by" value={group} />}
/>`,
  },
  "context-menu": {
    title: "Context Menu",
    description:
      "Right-click menu. No icons, one quiet header naming what it acts on.",
    usage: `import {
  ContextMenu, ContextMenuTrigger, ContextMenuContent,
  ContextMenuHeader, ContextMenuItem, ContextMenuSeparator,
} from "@/components/ui/context-menu"

<ContextMenu>
  <ContextMenuTrigger>…</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuHeader>PNG image</ContextMenuHeader>
    <ContextMenuSeparator />
    <ContextMenuItem>Rename</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
  },
  tag: {
    title: "Tag",
    description:
      "Tags are bordered and removable. Meta chips are flat, read-only label and value pairs.",
    usage: `import { MetaChip, Tag } from "@/components/ui/tag"

<Tag kind="Project" onRemove={remove}>Grabbit</Tag>
<MetaChip label="Project">Grabbit</MetaChip>`,
  },
  "sidebar-nav": {
    title: "Sidebar Nav",
    description:
      "Library sidebar rows: icon, label, count, and folders that open on a 240ms reveal. Selection is light blue.",
    usage: `import { SidebarGroup, SidebarItem, SidebarNav } from "@/components/ui/sidebar-nav"

<SidebarNav aria-label="Library">
  <SidebarItem icon={<InboxIcon />} badge={4} active>To Tidy</SidebarItem>
  <SidebarGroup label="Grabbit" defaultOpen>
    <SidebarItem nested>Capture bar</SidebarItem>
  </SidebarGroup>
</SidebarNav>`,
  },
  "resize-handle": {
    title: "Resize Handle",
    description:
      "Drag to resize the panel on its left. Arrow keys work too. The rule thickens while active.",
    usage: `import { ResizeHandle } from "@/components/ui/resize-handle"

<ResizeHandle
  label="Resize sidebar"
  value={width}
  onValueChange={setWidth}
  min={260}
  max={420}
/>`,
  },
  "inline-edit": {
    title: "Inline Edit",
    description:
      "Reads as text until clicked, then becomes a field. Enter or blur saves, Escape reverts.",
    usage: `import { InlineEdit } from "@/components/ui/inline-edit"

<InlineEdit label="File name" value={name} onValueChange={setName} />`,
  },
  "shortcut-input": {
    title: "Shortcut Input",
    description:
      "Click, then press the new keys. Escape cancels, Delete clears.",
    usage: `import { ShortcutInput } from "@/components/ui/shortcut-input"

<ShortcutInput
  label="Grab screen"
  value={keys}
  onValueChange={setKeys}
/>`,
  },
  "tool-pill": {
    title: "Tool Pill",
    description:
      "Floating annotation toolbar. The active tool is a dark neutral fill, not blue.",
    usage: `import { ToolPill, ToolPillButton, ToolPillSeparator } from "@/components/ui/tool-pill"

<ToolPill aria-label="Tools">
  <ToolPillButton aria-label="Select" active><MousePointerIcon /></ToolPillButton>
  <ToolPillSeparator />
  <ToolPillButton aria-label="Crop"><CropIcon /></ToolPillButton>
</ToolPill>`,
  },
  "color-swatches": {
    title: "Color Swatches",
    description:
      "Annotation colors, all 600 solids, with an optional custom color.",
    usage: `import { ColorSwatches } from "@/components/ui/color-swatches"

<ColorSwatches value={color} onValueChange={setColor} custom />`,
  },
  "level-picker": {
    title: "Level Picker",
    description:
      "A few fixed steps instead of a slider. Grabbit uses it for dim and blur.",
    usage: `import { LevelPicker } from "@/components/ui/level-picker"

<LevelPicker
  label="Dim"
  value={dim}
  onValueChange={setDim}
  levels={[
    { value: 0, label: "None" },
    { value: 30, label: "30%" },
    { value: 60, label: "60%" },
  ]}
/>`,
  },
  alert: {
    title: "Alert",
    description:
      "Inline warning with its actions on the same line.",
    usage: `import { Alert } from "@/components/ui/alert"

<Alert onDismiss={dismiss} actions={<Button size="sm" variant="secondary">Keep</Button>}>
  <strong>Looks accidental.</strong> Trash this capture?
</Alert>`,
  },
  empty: {
    title: "Empty",
    description:
      "Title, one line of help, one action. Nothing else.",
    usage: `import { Empty } from "@/components/ui/empty"

<Empty
  title="No captures yet"
  description="Take a screenshot and it shows up here."
>
  <Button variant="secondary">Grab screen</Button>
</Empty>`,
  },
  "drop-overlay": {
    title: "Drop Overlay",
    description:
      "Shown over a pane while files are dragged across it. The parent must be positioned.",
    usage: `import { DropOverlay } from "@/components/ui/drop-overlay"

<div className="relative">
  {dragging ? (
    <DropOverlay title="Drop to import" hint="PNG, JPG, or HEIC" />
  ) : null}
</div>`,
  },
  "prompt-input": {
    title: "Prompt Input",
    description:
      "Chat composer and messages. Enter sends, Shift+Enter adds a line.",
    usage: `import { ChatMessage, PromptInput } from "@/components/ui/prompt-input"

<ChatMessage from="user">Find my onboarding shots</ChatMessage>
<ChatMessage from="assistant">I found 12.</ChatMessage>
<PromptInput placeholder="Ask about your library…" onSend={send} />`,
  },
  "shimmer-text": {
    title: "Shimmer Text",
    description:
      "A sheen across text while something is being generated.",
    usage: `import { ShimmerText } from "@/components/ui/shimmer-text"

<ShimmerText active={loading}>Finding a project…</ShimmerText>`,
  },
  "slide-up-text": {
    title: "Slide Up Text",
    description:
      "New text slides up into place in 280ms when a suggestion is accepted.",
    usage: `import { SlideUpText } from "@/components/ui/slide-up-text"

<SlideUpText value={name} />`,
  },
} as const

export type ComponentSlug = keyof typeof componentDocs

export const componentSlugs = Object.keys(componentDocs) as ComponentSlug[]
