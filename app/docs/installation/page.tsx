import { Prose } from "@/components/docs/prose"
import { CodeBlock } from "@/components/docs/code-block"
import { Callout } from "@/components/docs/callout"
import { TableOfContents } from "@/components/docs/toc"

const tocItems = [
  { id: "requirements", title: "Requirements", level: 2 },
  { id: "package-managers", title: "Package Managers", level: 2 },
  { id: "npm", title: "npm", level: 3 },
  { id: "yarn", title: "yarn", level: 3 },
  { id: "pnpm", title: "pnpm", level: 3 },
  { id: "homebrew", title: "Homebrew", level: 2 },
  { id: "manual-installation", title: "Manual Installation", level: 2 },
  { id: "verify-installation", title: "Verify Installation", level: 2 },
]

export default function InstallationPage() {
  return (
    <div className="flex">
      <div className="flex-1 px-4 py-8 lg:px-8 lg:py-12 max-w-3xl">
        <Prose>
          <h1>Installation</h1>
          <p className="text-xl text-muted-foreground">
            Install Git Smart using your preferred package manager or through manual installation.
          </p>

          <h2 id="requirements">Requirements</h2>
          <ul>
            <li><strong>Node.js</strong> - Version 18.0 or higher</li>
            <li><strong>Git</strong> - Version 2.20 or higher</li>
            <li><strong>AI Provider API Key</strong> - OpenAI, Anthropic, or a compatible local LLM</li>
          </ul>

          <Callout type="info">
            Git Smart requires an AI provider to generate commit messages. You can use OpenAI, Anthropic, 
            or configure a local LLM like Ollama.
          </Callout>

          <h2 id="package-managers">Package Managers</h2>

          <h3 id="npm">npm</h3>
          <CodeBlock
            code="npm install -g git-smart"
            language="bash"
          />

          <h3 id="yarn">yarn</h3>
          <CodeBlock
            code="yarn global add git-smart"
            language="bash"
          />

          <h3 id="pnpm">pnpm</h3>
          <CodeBlock
            code="pnpm add -g git-smart"
            language="bash"
          />

          <h2 id="homebrew">Homebrew (macOS/Linux)</h2>
          <p>If you prefer Homebrew, you can install Git Smart using our tap:</p>

          <CodeBlock
            code={`# Add the tap
brew tap git-smart/tap

# Install
brew install git-smart`}
            language="bash"
            filename="terminal"
          />

          <h2 id="manual-installation">Manual Installation</h2>
          <p>
            For manual installation or development, clone the repository and build from source:
          </p>

          <CodeBlock
            code={`# Clone the repository
git clone https://github.com/git-smart/git-smart.git
cd git-smart

# Install dependencies
pnpm install

# Build the project
pnpm build

# Link globally
pnpm link --global`}
            language="bash"
            filename="terminal"
            showLineNumbers
          />

          <h2 id="verify-installation">Verify Installation</h2>
          <p>After installation, verify that Git Smart is correctly installed:</p>

          <CodeBlock
            code={`# Check version
git-smart --version

# View help
git-smart --help`}
            language="bash"
          />

          <p>You should see output similar to:</p>

          <CodeBlock
            code={`git-smart v2.4.0

Usage: git-smart [options] [command]

AI-powered Git workflow automation

Options:
  -V, --version        output the version number
  -a, --auto           auto-commit without confirmation
  -p, --push           push to remote after commit
  -m, --message <msg>  override AI-generated message
  -h, --help           display help for command

Commands:
  config               manage configuration
  init                 initialize in current repository`}
            language="text"
          />

          <Callout type="tip" title="Next Steps">
            Now that Git Smart is installed, configure your AI provider by setting up the required 
            environment variables. See the <a href="/docs/quick-start">Quick Start</a> guide.
          </Callout>
        </Prose>
      </div>
      <div className="hidden xl:block w-64 shrink-0 px-4 py-12">
        <TableOfContents items={tocItems} />
      </div>
    </div>
  )
}
