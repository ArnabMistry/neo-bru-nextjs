"use client"

import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuLabel,
} from "@/components/ui/context-menu"

export default function GlobalContextMenu({
  children,
}: {
  children: React.ReactNode
}) {

  const handleCopy = async () => {
    const selection = window.getSelection()?.toString()
    if (!selection) return
    await navigator.clipboard.writeText(selection)
  }

  const handleCut = async () => {
    const selection = window.getSelection()
    if (!selection || selection.rangeCount === 0) return

    const text = selection.toString()
    await navigator.clipboard.writeText(text)

    selection.deleteFromDocument()
  }

  const handlePaste = async () => {
    const activeElement = document.activeElement as HTMLElement

    if (
      activeElement &&
      (activeElement.tagName === "INPUT" ||
        activeElement.tagName === "TEXTAREA" ||
        activeElement.isContentEditable)
    ) {
      const text = await navigator.clipboard.readText()
      document.execCommand("insertText", false, text)
    }
  }

  const handleReload = () => {
    window.location.reload()
  }

  const handleToggleDark = () => {
    document.documentElement.classList.toggle("dark")
  }

  return (
    <ContextMenu>
      <ContextMenuTrigger>
        <div className="min-h-screen w-full">
          {children}
        </div>
      </ContextMenuTrigger>

      <ContextMenuContent className="w-56">
        <ContextMenuLabel>Actions</ContextMenuLabel>

        <ContextMenuItem onClick={handleCopy}>
          Copy
        </ContextMenuItem>

        <ContextMenuItem onClick={handleCut}>
          Cut
        </ContextMenuItem>

        <ContextMenuItem onClick={handlePaste}>
          Paste
        </ContextMenuItem>

        <ContextMenuSeparator />

        <ContextMenuItem onClick={handleReload}>
          Reload
        </ContextMenuItem>

        <ContextMenuItem onClick={handleToggleDark}>
          Toggle Dark Mode
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
