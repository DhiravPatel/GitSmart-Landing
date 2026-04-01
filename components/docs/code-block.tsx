"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "@/lib/utils"

interface CodeBlockProps {
  code: string
  language?: string
  filename?: string
  showLineNumbers?: boolean
  highlightLines?: number[]
}

export function CodeBlock({
  code,
  language = "bash",
  filename,
  showLineNumbers = false,
  highlightLines = [],
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const lines = code.split("\n")

  return (
    <div className="group relative my-4 rounded-lg border border-border bg-card overflow-hidden">
      {/* Header */}
      {(filename || language) && (
        <div className="flex items-center justify-between border-b border-border bg-muted/50 px-4 py-2">
          <div className="flex items-center gap-2">
            {filename && (
              <span className="text-xs font-medium text-foreground">{filename}</span>
            )}
            {!filename && language && (
              <span className="text-xs text-muted-foreground">{language}</span>
            )}
          </div>
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            aria-label="Copy code"
          >
            {copied ? (
              <Check className="h-4 w-4 text-primary" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
        </div>
      )}

      {/* Code content */}
      <div className="relative overflow-x-auto">
        {!filename && !language && (
          <button
            onClick={handleCopy}
            className="absolute right-2 top-2 p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100"
            aria-label="Copy code"
          >
            {copied ? (
              <Check className="h-4 w-4 text-primary" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>
        )}
        <pre className="p-4 text-sm leading-relaxed">
          <code className="font-mono">
            {showLineNumbers ? (
              lines.map((line, index) => (
                <div
                  key={index}
                  className={cn(
                    "flex",
                    highlightLines.includes(index + 1) && "bg-primary/10 -mx-4 px-4"
                  )}
                >
                  <span className="select-none pr-4 text-muted-foreground/50 text-right w-8">
                    {index + 1}
                  </span>
                  <span className="flex-1 text-foreground">{line}</span>
                </div>
              ))
            ) : (
              <span className="text-foreground">{code}</span>
            )}
          </code>
        </pre>
      </div>
    </div>
  )
}

interface InlineCodeProps {
  children: React.ReactNode
}

export function InlineCode({ children }: InlineCodeProps) {
  return (
    <code className="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm text-foreground">
      {children}
    </code>
  )
}
