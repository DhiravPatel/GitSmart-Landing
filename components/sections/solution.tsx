import { ArrowRight, Check, X } from "lucide-react"
import { Terminal } from "@/components/terminal"

const beforeCommands = [
  "git add .",
  'git commit -m "update stuff"',
  "git push",
  "# error: no upstream branch",
  "git push --set-upstream origin main",
]

const afterCommands = ["git-smart --auto"]

export function SolutionSection() {
  return (
    <section className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            One command.{" "}
            <span className="text-primary">Everything handled.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Git Smart replaces your entire Git workflow with a single intelligent command.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Before */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-destructive/20 flex items-center justify-center">
                <X className="w-4 h-4 text-destructive" />
              </div>
              <span className="text-lg font-semibold text-muted-foreground">Before</span>
            </div>
            <Terminal commands={beforeCommands} title="terminal" copyable={false} />
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs">5+ commands</span>
              <span className="px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs">Manual messages</span>
              <span className="px-3 py-1 rounded-full bg-destructive/10 text-destructive text-xs">Error prone</span>
            </div>
          </div>

          {/* After */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <Check className="w-4 h-4 text-primary" />
              </div>
              <span className="text-lg font-semibold text-primary">After</span>
            </div>
            <Terminal commands={afterCommands} title="git-smart" />
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs">1 command</span>
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs">AI messages</span>
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs">Auto upstream</span>
            </div>
          </div>
        </div>

        {/* Arrow indicator for mobile */}
        <div className="flex justify-center mt-8 lg:hidden">
          <ArrowRight className="w-8 h-8 text-primary rotate-90" />
        </div>
      </div>
    </section>
  )
}
