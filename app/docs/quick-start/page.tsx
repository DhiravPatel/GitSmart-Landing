import { Prose } from "@/components/docs/prose"
import { CodeBlock } from "@/components/docs/code-block"
import { Callout } from "@/components/docs/callout"
import { TableOfContents } from "@/components/docs/toc"

const tocItems = [
  { id: "configure-ai-provider", title: "Configure AI Provider", level: 2 },
  { id: "first-commit", title: "Your First Commit", level: 2 },
  { id: "interactive-mode", title: "Interactive Mode", level: 2 },
  { id: "auto-mode", title: "Auto Mode", level: 2 },
  { id: "push-to-remote", title: "Push to Remote", level: 2 },
]

export default function QuickStartPage() {
  return (
    <div className="flex">
      <div className="flex-1 px-4 py-8 lg:px-8 lg:py-12 max-w-3xl">
        <Prose>
          <h1>Quick Start</h1>
          <p className="text-xl text-muted-foreground">
            Get started with Git Smart in just a few minutes. This guide will walk you through 
            configuring your AI provider and making your first AI-powered commit.
          </p>

          <h2 id="configure-ai-provider">Step 1: Configure AI Provider</h2>
          <p>
            Git Smart needs an AI provider to generate commit messages. Set up your preferred provider 
            using environment variables:
          </p>

          <h4>OpenAI (Recommended)</h4>
          <CodeBlock
            code={`# Add to your shell profile (.bashrc, .zshrc, etc.)
export OPENAI_API_KEY="sk-your-api-key-here"`}
            language="bash"
          />

          <h4>Anthropic Claude</h4>
          <CodeBlock
            code={`export ANTHROPIC_API_KEY="sk-ant-your-api-key-here"`}
            language="bash"
          />

          <h4>Local LLM (Ollama)</h4>
          <CodeBlock
            code={`export GIT_SMART_PROVIDER="ollama"
export OLLAMA_HOST="http://localhost:11434"`}
            language="bash"
          />

          <Callout type="tip" title="Using a Config File">
            You can also use a config file instead of environment variables. 
            Run <code>git-smart config --init</code> to create one.
          </Callout>

          <h2 id="first-commit">Step 2: Your First Commit</h2>
          <p>Navigate to a Git repository with some uncommitted changes and run:</p>

          <CodeBlock
            code="git-smart"
            language="bash"
          />

          <p>Git Smart will:</p>
          <ol>
            <li>Stage all modified files</li>
            <li>Analyze the diff</li>
            <li>Generate a commit message</li>
            <li>Show you the proposed commit for review</li>
          </ol>

          <CodeBlock
            code={`$ git-smart

Analyzing changes...

Proposed commit message:
────────────────────────
feat(auth): add password reset functionality

- Add forgot password form component
- Create password reset API endpoint
- Send reset email with secure token
- Add password validation helpers
────────────────────────

? Proceed with this commit? (Y/n/e)`}
            language="text"
            filename="terminal"
          />

          <h2 id="interactive-mode">Interactive Mode</h2>
          <p>
            By default, Git Smart runs in interactive mode, giving you options to:
          </p>

          <ul>
            <li><strong>Y (Yes)</strong> - Accept the commit message and commit</li>
            <li><strong>n (No)</strong> - Cancel the operation</li>
            <li><strong>e (Edit)</strong> - Open the message in your editor</li>
            <li><strong>r (Regenerate)</strong> - Ask AI for a different message</li>
          </ul>

          <h2 id="auto-mode">Auto Mode</h2>
          <p>
            For quick commits without confirmation, use auto mode:
          </p>

          <CodeBlock
            code="git-smart --auto"
            language="bash"
          />

          <Callout type="warning" title="Use with Caution">
            Auto mode commits immediately without review. Use it for minor changes where 
            you trust the AI&apos;s judgment.
          </Callout>

          <h2 id="push-to-remote">Push to Remote</h2>
          <p>
            To commit and push in one command, add the <code>--push</code> flag:
          </p>

          <CodeBlock
            code={`# Commit and push interactively
git-smart --push

# Full auto: commit and push without confirmation
git-smart --auto --push

# Shorthand
git-smart -ap`}
            language="bash"
          />

          <Callout type="info">
            You&apos;re all set! Check out the <a href="/docs/commands">Commands Reference</a> for 
            more options, or learn about <a href="/docs/config-file">Configuration</a> to customize 
            Git Smart for your workflow.
          </Callout>
        </Prose>
      </div>
      <div className="hidden xl:block w-64 shrink-0 px-4 py-12">
        <TableOfContents items={tocItems} />
      </div>
    </div>
  )
}
