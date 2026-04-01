import { Sparkles, Zap, GitBranch, MessageSquare, GitMerge, Terminal } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "AI Commit Messages",
    description: "Intelligent commit messages generated from your code changes using advanced AI.",
  },
  {
    icon: Zap,
    title: "One Command Workflow",
    description: "Replace add, commit, and push with a single command. Maximum efficiency.",
  },
  {
    icon: GitBranch,
    title: "Auto Push & Upstream",
    description: "Automatic upstream handling and intelligent push with error recovery.",
  },
  {
    icon: MessageSquare,
    title: "Interactive Mode",
    description: "Review and edit suggestions before committing. Full control when you need it.",
  },
  {
    icon: GitMerge,
    title: "Smart Rebase Handling",
    description: "Intelligent conflict detection and automated rebase workflows.",
  },
  {
    icon: Terminal,
    title: "Developer Friendly CLI",
    description: "Beautiful terminal output with clear progress indicators and helpful messages.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Built for{" "}
            <span className="text-primary">developers</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Every feature designed to make your Git workflow faster, smarter, and more enjoyable.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-card/30 backdrop-blur-sm border border-border hover:border-primary/50 hover:bg-card/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
