"use client"

import { useState } from "react"
import {
  CropIcon,
  ImageIcon,
  InboxIcon,
  MessageCircleIcon,
  MousePointer2Icon,
  PlusIcon,
  SquareIcon,
  TypeIcon,
} from "lucide-react"

import { Alert } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { ColorSwatches } from "@/components/ui/color-swatches"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuHeader,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import { DropOverlay } from "@/components/ui/drop-overlay"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Empty } from "@/components/ui/empty"
import { InlineEdit } from "@/components/ui/inline-edit"
import { LevelPicker } from "@/components/ui/level-picker"
import { ChatMessage, PromptInput } from "@/components/ui/prompt-input"
import { ResizeHandle } from "@/components/ui/resize-handle"
import { ShimmerText } from "@/components/ui/shimmer-text"
import { ShortcutInput } from "@/components/ui/shortcut-input"
import {
  SidebarDot,
  SidebarGroup,
  SidebarItem,
  SidebarNav,
} from "@/components/ui/sidebar-nav"
import { SlideUpText } from "@/components/ui/slide-up-text"
import { SoftControl } from "@/components/ui/soft-control"
import { MetaChip, Tag } from "@/components/ui/tag"
import { ToolPill, ToolPillButton, ToolPillSeparator } from "@/components/ui/tool-pill"

export function SoftControlPreview() {
  const [group, setGroup] = useState("Project")

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<SoftControl label="Group by" value={group} />} />
      <DropdownMenuContent>
        <DropdownMenuRadioGroup value={group} onValueChange={setGroup}>
          {["Project", "Flow", "Date"].map((name) => (
            <DropdownMenuRadioItem key={name} value={name} closeOnClick>
              {name}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function ContextMenuPreview() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="grid h-24 w-56 place-items-center rounded-md border border-dashed border-input text-[13px] text-muted-foreground select-none">
        Right-click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuHeader>PNG image</ContextMenuHeader>
        <ContextMenuSeparator />
        <ContextMenuItem>Rename</ContextMenuItem>
        <ContextMenuItem>Show in Finder</ContextMenuItem>
        <ContextMenuItem variant="destructive">Move to Trash</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

export function TagPreview() {
  const [tags, setTags] = useState(["Grabbit", "WIP"])

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {tags.map((name, index) => (
          <Tag
            key={name}
            kind={index === 0 ? "Project" : "Tag"}
            removeLabel={`Remove ${name}`}
            onRemove={() => setTags((all) => all.filter((tag) => tag !== name))}
          >
            {name}
          </Tag>
        ))}
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setTags((all) => [...all, `Tag ${Date.now() % 1000}`])}
        >
          <PlusIcon />
          Add
        </Button>
      </div>
      <MetaChip label="Project">Grabbit</MetaChip>
    </div>
  )
}

export function SidebarNavPreview() {
  const [active, setActive] = useState("tidy")

  return (
    <SidebarNav aria-label="Library example" className="w-60">
      <SidebarItem
        icon={<MessageCircleIcon />}
        active={active === "chat"}
        onClick={() => setActive("chat")}
      >
        Chat
      </SidebarItem>
      <SidebarItem
        icon={<InboxIcon />}
        badge={4}
        active={active === "tidy"}
        onClick={() => setActive("tidy")}
      >
        To Tidy
      </SidebarItem>
      <SidebarGroup label="Grabbit" defaultOpen>
        {["Capture bar", "Annotator"].map((name, index) => (
          <SidebarItem
            key={name}
            nested
            badge={index === 0 ? <SidebarDot label="New" /> : "2d"}
            active={active === name}
            onClick={() => setActive(name)}
          >
            {name}
          </SidebarItem>
        ))}
      </SidebarGroup>
    </SidebarNav>
  )
}

export function ResizeHandlePreview() {
  const [width, setWidth] = useState(120)

  return (
    <div className="flex h-28 w-full max-w-sm overflow-hidden rounded-md border text-[13px] text-muted-foreground">
      <div className="shrink-0 bg-sidebar p-3" style={{ width }}>
        {width}px
      </div>
      <ResizeHandle
        label="Resize example panel"
        value={width}
        onValueChange={setWidth}
        min={80}
        max={220}
      />
      <div className="min-w-0 flex-1 bg-content p-3">Content</div>
    </div>
  )
}

export function InlineEditPreview() {
  const [name, setName] = useState("Autumn Scene")
  return <InlineEdit label="File name" value={name} onValueChange={setName} />
}

export function ShortcutInputPreview() {
  const [keys, setKeys] = useState(["⇧", "⌘", "3"])

  return (
    <div className="flex w-full max-w-xs items-center justify-between border-b py-2 text-sm font-medium">
      Grab screen
      <ShortcutInput label="Grab screen" value={keys} onValueChange={setKeys} />
    </div>
  )
}

const tools = [
  { name: "Select", icon: <MousePointer2Icon /> },
  { name: "Spotlight", icon: <SquareIcon /> },
  { name: "Crop", icon: <CropIcon /> },
  { name: "Text", icon: <TypeIcon /> },
]

export function ToolPillPreview() {
  const [tool, setTool] = useState("Select")

  return (
    <ToolPill aria-label="Annotation tools">
      {tools.map((item) => (
        <ToolPillButton
          key={item.name}
          aria-label={item.name}
          title={item.name}
          active={tool === item.name}
          onClick={() => setTool(item.name)}
        >
          {item.icon}
        </ToolPillButton>
      ))}
      <ToolPillSeparator />
      <ToolPillButton aria-label="Color">
        <span className="size-5 rounded-full bg-ds-tomato-600" />
      </ToolPillButton>
    </ToolPill>
  )
}

export function ColorSwatchesPreview() {
  const [color, setColor] = useState("#9bcaf6")
  return (
    <ColorSwatches value={color} onValueChange={setColor} custom className="max-w-40" />
  )
}

export function LevelPickerPreview() {
  const [dim, setDim] = useState(30)

  return (
    <div className="flex w-52 flex-col gap-1.5 text-[13px]">
      <div className="flex justify-between">
        <span className="text-muted-foreground">Dim</span>
        <span>{dim}%</span>
      </div>
      <LevelPicker
        label="Dim"
        value={dim}
        onValueChange={setDim}
        levels={[0, 5, 15, 30, 60].map((value) => ({ value, label: `${value}%` }))}
      />
    </div>
  )
}

export function AlertPreview() {
  const [open, setOpen] = useState(true)
  if (!open) {
    return (
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Show alert
      </Button>
    )
  }

  return (
    <Alert
      className="max-w-md"
      onDismiss={() => setOpen(false)}
      actions={
        <Button size="sm" variant="destructive" onClick={() => setOpen(false)}>
          Trash
        </Button>
      }
    >
      <strong>Looks accidental.</strong> Trash this capture?
    </Alert>
  )
}

export function EmptyPreview() {
  return (
    <Empty
      icon={<ImageIcon />}
      title="No captures yet"
      description="Take a screenshot and it shows up here."
    >
      <Button variant="secondary">Grab screen</Button>
    </Empty>
  )
}

export function DropOverlayPreview() {
  return (
    <div className="relative h-36 w-full max-w-sm rounded-md bg-surface">
      <DropOverlay icon={<ImageIcon />} title="Drop to import" hint="PNG, JPG, or HEIC" />
    </div>
  )
}

export function PromptInputPreview() {
  const [messages, setMessages] = useState(["Find my onboarding shots"])

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <ChatMessage from="user">{messages[messages.length - 1]}</ChatMessage>
      <ChatMessage from="assistant">I found 12 captures.</ChatMessage>
      <PromptInput
        placeholder="Ask about your library…"
        onSend={(text) => setMessages((all) => [...all, text])}
      />
    </div>
  )
}

export function ShimmerTextPreview() {
  return <ShimmerText className="text-sm">Finding a project…</ShimmerText>
}

export function SlideUpTextPreview() {
  const names = ["autumn", "Autumn Scene"]
  const [index, setIndex] = useState(0)

  return (
    <div className="flex flex-col items-center gap-3 text-sm">
      <SlideUpText value={names[index]} />
      <Button variant="secondary" onClick={() => setIndex(1 - index)}>
        Swap
      </Button>
    </div>
  )
}
