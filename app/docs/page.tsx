import { Prose } from "@/components/docs/prose"
import { CodeBlock } from "@/components/docs/code-block"
import { Callout } from "@/components/docs/callout"
import { TableOfContents } from "@/components/docs/toc"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const tocItems = [
  { id: "what-is-git-smart", title: "What is Git Smart?", level: 2 },
  { id: "key-features", title: "Key Features", level: 2 },
  { id: "quick-start", title: "Quick Start", level: 2 },
  { id: "why-git-smart", title: "Why Git Smart?", level: 2 },
]

export default function DocsPage() {
  return (
    <div className="flex">
      <div className="flex-1 px-4 py-8 lg:px-8 lg:py-12 max-w-3xl">
        <Prose>
          <h1>Introduction</h1>
          <p className="text-xl text-muted-foreground">
            Git Smart is an AI-powered CLI tool that automates your entire Git workflow. 
            Stage changes, generate intelligent commit messages, and push to remote - all in one command.
          </p>

          <h2 id="what-is-git-smart">What is Git Smart?</h2>
          <p>
            Git Smart is a developer productivity tool that eliminates the friction of writing commit messages. 
            It uses AI to analyze your staged changes and generate meaningful, conventional commit messages automatically.
          </p>

          <p>
            Instead of context-switching to write commit messages, you can stay in flow:
          </p>

          <CodeBlock
            code="git-smart"
            language="bash"
          />

          <p>
            That&apos;s it. Git Smart will stage your changes, analyze the diff, generate a commit message, 
            and optionally push to your remote - all with a single command.
          </p>

          <h2 id="key-features">Key Features</h2>
          <ul>
            <li><strong>AI-Powered Commits</strong> - Generates contextual, conventional commit messages using OpenAI, Anthropic, or local LLMs</li>
            <li><strong>One Command Workflow</strong> - Stage, commit, and push in a single command</li>
            <li><strong>Interactive Mode</strong> - Review and edit suggestions before committing</li>
            <li><strong>Auto Mode</strong> - Fully automated for quick iterations</li>
            <li><strong>Conventional Commits</strong> - Follows the Conventional Commits specification</li>
            <li><strong>Smart Staging</strong> - Intelligently groups related changes</li>
            <li><strong>Git Hooks Integration</strong> - Works with your existing Git workflow</li>
          </ul>

          <h2 id="quick-start">Quick Start</h2>
          <p>Get up and running in under a minute:</p>

          <CodeBlock
            code={`# Install globally
npm install -g git-smart

# Set up your AI provider
export OPENAI_API_KEY=your-key-here

# Run in your Git repository
git-smart`}
            language="bash"
            filename="terminal"
          />

          <Callout type="tip" title="Pro Tip">
            Use <code>git-smart --auto</code> to skip the interactive review and commit automatically. 
            Perfect for quick fixes and minor changes.
          </Callout>

          <h2 id="why-git-smart">Why Git Smart?</h2>
          <p>
            Writing commit messages is a common pain point for developers. Good commit messages are important 
            for code review, debugging, and project history - but they interrupt your coding flow.
          </p>

          <p>
            Git Smart solves this by:
          </p>

          <ul>
            <li>Analyzing your actual code changes to generate relevant messages</li>
            <li>Following commit message best practices automatically</li>
            <li>Reducing context-switching so you can stay focused on coding</li>
            <li>Maintaining consistent commit style across your team</li>
          </ul>

          <div className="not-prose flex gap-3 mt-8">
            <Button asChild>
              <Link href="/docs/installation" className="flex items-center gap-2">
                Installation Guide
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/docs/quick-start">Quick Start Tutorial</Link>
            </Button>
          </div>
        </Prose>
      </div>
      <div className="hidden xl:block w-64 shrink-0 px-4 py-12">
        <TableOfContents items={tocItems} />
      </div>
    </div>
  )
}
