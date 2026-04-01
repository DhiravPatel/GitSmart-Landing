"use client"

import { Github, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AnimatedTerminal } from "@/components/terminal"

const terminalSteps = [
  {
    command: "git-smart --auto",
    output: [
      "→ Analyzing changes...",
      "→ Generating commit message...",
      "✓ feat: add user authentication flow",
      "→ Committing changes...",
      "✓ Committed successfully",
      "→ Pushing to origin/main...",
      "✓ Pushed successfully",
    ],
  },
]

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(13,150,136,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(13,150,136,0.1),transparent_40%)]" />
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '64px 64px'
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Now Open Source
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight text-balance">
              Commit. Push.{" "}
              <span className="text-primary">Done.</span>
            </h1>
            
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 text-pretty">
              AI-powered Git automation in one command. Stop writing commit messages manually and let Git Smart handle your entire workflow.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground glow-effect group">
                Get Started
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" asChild className="border-border hover:bg-secondary">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <Github className="w-5 h-5" />
                  View on GitHub
                </a>
              </Button>
            </div>

            {/* Quick Install */}
            <div className="mt-8 flex items-center justify-center lg:justify-start gap-3">
              <code className="px-4 py-2 rounded-lg bg-card/50 border border-border font-mono text-sm text-muted-foreground">
                npm install -g git-smart
              </code>
            </div>
          </div>

          {/* Terminal Animation */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-primary/5 blur-3xl rounded-3xl" />
            <div className="relative">
              <AnimatedTerminal steps={terminalSteps} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
