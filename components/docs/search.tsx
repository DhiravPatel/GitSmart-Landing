"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

type SearchResult = {
  title: string
  href: string
  section: string
  description: string
}

const searchData: SearchResult[] = [
  {
    title: "Introduction",
    href: "/docs",
    section: "Getting Started",
    description: "Learn what Git Smart is and how it can help you write better commit messages.",
  },
  {
    title: "Installation",
    href: "/docs/installation",
    section: "Getting Started",
    description: "Install Git Smart via npm, Homebrew, or download the binary directly.",
  },
  {
    title: "Quick Start",
    href: "/docs/quick-start",
    section: "Getting Started",
    description: "Get up and running with Git Smart in under 5 minutes.",
  },
  {
    title: "AI Providers",
    href: "/docs/ai-providers",
    section: "Core Concepts",
    description: "Configure OpenAI, Anthropic, Ollama, or other AI providers for commit message generation.",
  },
  {
    title: "Commands",
    href: "/docs/commands",
    section: "CLI Reference",
    description: "Complete reference for all Git Smart CLI commands including commit, config, and more.",
  },
  {
    title: "Config File",
    href: "/docs/config-file",
    section: "Configuration",
    description: "Configure Git Smart using .gitsmart.json or .gitsmartrc files.",
  },
]

export function DocsSearch() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")

  const filteredResults = query.length > 0
    ? searchData.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase()) ||
          item.section.toLowerCase().includes(query.toLowerCase())
      )
    : searchData

  const handleClose = () => {
    setOpen(false)
    setQuery("")
  }

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  return (
    <>
      {/* Desktop search trigger */}
      <button
        onClick={() => setOpen(true)}
        className="hidden md:flex items-center gap-2 w-full max-w-md h-9 px-3 rounded-md border border-border bg-muted/50 text-sm text-muted-foreground hover:bg-muted transition-colors"
      >
        <Search className="h-4 w-4" />
        <span className="flex-1 text-left">Search documentation...</span>
        <kbd className="pointer-events-none hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border border-border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
          <span className="text-xs">Ctrl</span>K
        </kbd>
      </button>

      {/* Mobile search trigger */}
      <button
        onClick={() => setOpen(true)}
        className="md:hidden flex items-center gap-2 w-full h-10 px-3 rounded-md border border-border bg-muted/50 text-sm text-muted-foreground"
      >
        <Search className="h-4 w-4" />
        <span className="flex-1 text-left">Search documentation...</span>
      </button>

      {/* Search dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="overflow-hidden p-0 max-w-lg">
          <DialogTitle className="sr-only">Search Documentation</DialogTitle>
          <DialogDescription className="sr-only">
            Search through Git Smart documentation pages and navigate to results
          </DialogDescription>
          <div className="flex items-center border-b border-border px-3">
            <Search className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search documentation..."
              className="flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none border-0 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground"
            />
          </div>
          <div className="max-h-[300px] overflow-y-auto p-2">
            {filteredResults.length === 0 ? (
              <div className="py-6 text-center text-sm text-muted-foreground">
                No results found for "{query}"
              </div>
            ) : (
              <div className="space-y-1">
                {filteredResults.map((result) => (
                  <Link
                    key={result.href}
                    href={result.href}
                    onClick={handleClose}
                    className={cn(
                      "w-full flex flex-col items-start gap-1 rounded-md px-3 py-2 text-left text-sm",
                      "hover:bg-accent hover:text-accent-foreground transition-colors"
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{result.title}</span>
                      <span className="text-xs text-muted-foreground">{result.section}</span>
                    </div>
                    <span className="text-xs text-muted-foreground line-clamp-1">
                      {result.description}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <div className="flex items-center justify-between border-t border-border px-3 py-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <kbd className="rounded border border-border bg-muted px-1.5 py-0.5">Enter</kbd>
              <span>to select</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="rounded border border-border bg-muted px-1.5 py-0.5">Esc</kbd>
              <span>to close</span>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
