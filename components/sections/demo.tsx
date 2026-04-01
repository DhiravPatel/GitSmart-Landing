"use client"

import { AnimatedTerminal } from "@/components/terminal"

const interactiveSteps = [
  {
    command: "git-smart",
    output: [
      "→ Analyzing 3 changed files...",
      "→ Generating commit message...",
      "",
      "  Suggested commit message:",
      '  "feat(auth): implement JWT token refresh logic"',
      "",
      "  [y] Accept  [e] Edit  [r] Regenerate  [q] Quit",
    ],
  },
  {
    command: "y",
    output: [
      "✓ Staged 3 files",
      "✓ Committed: feat(auth): implement JWT token refresh logic",
      "✓ Pushed to origin/feature/auth",
      "",
      "  Done in 2.3s",
    ],
  },
]

const autoSteps = [
  {
    command: "git-smart --auto",
    output: [
      "→ Analyzing changes...",
      "→ Detected: 2 modified, 1 new file",
      "→ Generating commit message...",
      "✓ fix(api): resolve rate limiting edge case",
      "✓ Committed successfully",
      "→ Pushing to origin/main...",
      "✓ Pushed successfully",
      "",
      "  Completed in 1.8s",
    ],
  },
]

export function DemoSection() {
  return (
    <section id="demo" className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            See it in{" "}
            <span className="text-primary">action</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Watch how Git Smart transforms your workflow with intelligent automation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Interactive Mode */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                Interactive Mode
              </div>
            </div>
            <p className="text-muted-foreground text-sm mb-4">
              Review and approve commit messages before they are applied. Perfect for important commits.
            </p>
            <AnimatedTerminal steps={interactiveSteps} />
          </div>

          {/* Auto Mode */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                Auto Mode
              </div>
            </div>
            <p className="text-muted-foreground text-sm mb-4">
              Fully automated workflow for quick commits. Just run and forget.
            </p>
            <AnimatedTerminal steps={autoSteps} />
          </div>
        </div>
      </div>
    </section>
  )
}
