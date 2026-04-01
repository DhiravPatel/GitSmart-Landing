"use client"

import { useState } from "react"
import { Copy, Check, Download, Terminal as TerminalIcon, Settings, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const tabs = [
  { id: "installation", label: "Installation", icon: Download },
  { id: "usage", label: "Usage", icon: TerminalIcon },
  { id: "config", label: "Configuration", icon: Settings },
]

const tabContent = {
  installation: {
    title: "Quick Installation",
    description: "Install Git Smart globally using your preferred package manager.",
    blocks: [
      { label: "npm", command: "npm install -g git-smart" },
      { label: "yarn", command: "yarn global add git-smart" },
      { label: "pnpm", command: "pnpm add -g git-smart" },
    ],
  },
  usage: {
    title: "Basic Usage",
    description: "Start using Git Smart immediately after installation.",
    blocks: [
      { label: "Interactive", command: "git-smart" },
      { label: "Auto mode", command: "git-smart --auto" },
      { label: "Help", command: "git-smart --help" },
    ],
  },
  config: {
    title: "Environment Setup",
    description: "Configure your AI provider for intelligent commit messages.",
    blocks: [
      { label: "OpenAI", command: "export OPENAI_API_KEY=your-key-here" },
      { label: "Anthropic", command: "export ANTHROPIC_API_KEY=your-key-here" },
      { label: "Config file", command: "git-smart config --init" },
    ],
  },
}

function CodeBlock({ label, command }: { label: string; command: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-card/50 border border-border">
      <span className="text-xs text-muted-foreground uppercase tracking-wide min-w-[80px]">{label}</span>
      <code className="flex-1 font-mono text-sm text-foreground overflow-x-auto">{command}</code>
      <button
        onClick={handleCopy}
        className="p-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground flex-shrink-0"
        aria-label="Copy to clipboard"
      >
        {copied ? (
          <Check className="w-4 h-4 text-primary" />
        ) : (
          <Copy className="w-4 h-4" />
        )}
      </button>
    </div>
  )
}

export function DocsSection() {
  const [activeTab, setActiveTab] = useState("installation")
  const content = tabContent[activeTab as keyof typeof tabContent]

  return (
    <section id="docs" className="py-20 lg:py-32 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Get{" "}
            <span className="text-primary">started</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Up and running in under a minute. No complex configuration required.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1 rounded-xl bg-card/50 border border-border">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          <div className="text-center">
            <h3 className="text-xl font-semibold text-foreground">{content.title}</h3>
            <p className="mt-2 text-muted-foreground">{content.description}</p>
          </div>

          <div className="space-y-3">
            {content.blocks.map((block, index) => (
              <CodeBlock key={index} {...block} />
            ))}
          </div>
        </div>

        {/* Link to full docs */}
        <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline" className="group">
            <Link href="/docs" className="flex items-center gap-2">
              View Full Documentation
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
