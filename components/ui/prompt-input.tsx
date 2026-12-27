"use client"

import * as React from "react"
import { cn } from "cn"
import { ArrowUpIcon } from "lucide-react"

/** Chat composer. Enter sends, Shift+Enter adds a line. */
function PromptInput({
  onSend,
  label = "Message",
  placeholder,
  disabled = false,
  className,
  children,
}: {
  onSend: (text: string) => void
  label?: string
  placeholder?: string
  disabled?: boolean
  className?: string
  /** Controls for the left side of the bottom bar. */
  children?: React.ReactNode
}) {
  const [text, setText] = React.useState("")

  function send() {
    const message = text.trim()
    if (!message || disabled) return
    onSend(message)
    setText("")
  }

  return (
    <form
      data-slot="prompt-input"
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
      className={cn(
        "flex w-full flex-col gap-2 rounded-[12px] border bg-card px-3 pt-3 pb-2.5 shadow-subtle has-[textarea:focus-visible]:border-ring has-[textarea:focus-visible]:ring-3 has-[textarea:focus-visible]:ring-ring/50",
        className
      )}
    >
      <textarea
        aria-label={label}
        placeholder={placeholder}
        disabled={disabled}
        rows={3}
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return
          event.preventDefault()
          send()
        }}
        className="field-sizing-content max-h-[180px] min-h-16 w-full resize-none bg-transparent text-sm leading-[1.45] outline-none placeholder:text-muted-foreground disabled:opacity-70"
      />
      <div className="flex min-h-7 items-center gap-2">
        <div className="flex min-w-0 flex-1 items-center gap-1.5">{children}</div>
        <button
          type="submit"
          aria-label="Send"
          disabled={disabled || text.trim() === ""}
          className="grid size-7 shrink-0 place-items-center rounded-md bg-ds-neutral-1000 text-ds-neutral-100 outline-none hover:bg-ds-neutral-900 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-35 dark:bg-ds-neutral-100 dark:text-ds-neutral-1000 dark:hover:bg-ds-neutral-200"
        >
          <ArrowUpIcon className="size-[15px]" />
        </button>
      </div>
    </form>
  )
}

/** User messages sit in a light blue bubble; replies are plain text. */
function ChatMessage({
  from,
  className,
  ...props
}: React.ComponentProps<"div"> & { from: "user" | "assistant" }) {
  return (
    <div
      data-slot="chat-message"
      className={cn(
        "text-sm leading-[1.45] text-foreground",
        from === "user"
          ? "max-w-[70%] self-end rounded-lg bg-ds-blue-200 px-3 py-2.5 dark:bg-ds-blue-700/20"
          : "self-stretch",
        className
      )}
      {...props}
    />
  )
}

export { ChatMessage, PromptInput }
