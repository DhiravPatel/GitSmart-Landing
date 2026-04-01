import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Git Smart has completely changed how I work. I save at least 30 minutes a day not writing commit messages manually.",
    author: "Sarah Chen",
    role: "Senior Engineer at Vercel",
    avatar: "SC",
  },
  {
    quote: "The AI-generated commit messages are surprisingly accurate. It understands the context of my changes better than I expected.",
    author: "Marcus Johnson",
    role: "Tech Lead at Stripe",
    avatar: "MJ",
  },
  {
    quote: "I was skeptical at first, but now I can't imagine going back. The --auto flag is perfect for quick iterations.",
    author: "Emma Rodriguez",
    role: "Full Stack Developer",
    avatar: "ER",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Loved by{" "}
            <span className="text-primary">developers</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Join thousands of developers who have transformed their Git workflow.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative p-6 rounded-2xl bg-card/30 backdrop-blur-sm border border-border hover:border-primary/30 transition-all"
            >
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              <p className="text-foreground mb-6 text-pretty">&ldquo;{testimonial.quote}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-medium">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{testimonial.author}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
