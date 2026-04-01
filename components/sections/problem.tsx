import { MessageSquareOff, Terminal, AlertTriangle } from "lucide-react"

const problems = [
  {
    icon: MessageSquareOff,
    title: "Commit message fatigue",
    description: "Writing meaningful commit messages is tedious and breaks your flow.",
  },
  {
    icon: Terminal,
    title: "Too many commands",
    description: "git add, git commit, git push... the same repetitive workflow, every time.",
  },
  {
    icon: AlertTriangle,
    title: "Push errors & upstream issues",
    description: "Dealing with upstream tracking, remote errors, and branch management.",
  },
]

export function ProblemSection() {
  return (
    <section className="py-20 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            The Git workflow is{" "}
            <span className="text-muted-foreground">broken</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Every developer knows the pain of repetitive Git commands and meaningless commit messages.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-4 group-hover:bg-destructive/20 transition-colors">
                <problem.icon className="w-6 h-6 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{problem.title}</h3>
              <p className="text-muted-foreground text-sm">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
