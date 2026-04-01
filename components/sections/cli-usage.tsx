"use client"

import { useState } from "react"
import { Copy, Check } from "lucide-react"

const commands = [
  {
    command: "git-smart",
    description: "Interactive mode - review and approve commit messages",
  },
  {
    command: "git-smart --auto",
    description: "Fully automatic - commit and push without prompts",
  },
  {
    command: "git-smart --dry-run",
    description: "Preview changes without committing",
  },
  {
    command: "git-smart --amend",
    description: "Amend the last commit with new changes",
  },
]

function CommandBlock({ command, description }: { command: string; description: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="group p-4 rounded-xl bg-card/50 border border-border hover:border-primary/50 transition-all">
      <div className="flex items-center justify-between gap-4">
        <code className="font-mono text-sm text-foreground">{command}</code>
        <button
          onClick={handleCopy}
          className="p-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Copy to clipboard"
        >
          {copied ? (
            <Check className="w-4 h-4 text-primary" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  )
}

export function CLIUsageSection() {
  return (
    <section className="py-20 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Simple{" "}
            <span className="text-primary">commands</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Clean CLI interface with intuitive flags for every use case.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {commands.map((cmd, index) => (
            <CommandBlock key={index} {...cmd} />
          ))}
        </div>
      </div>
    </section>
  )
}
