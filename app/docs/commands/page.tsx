import { Prose } from "@/components/docs/prose"
import { CodeBlock } from "@/components/docs/code-block"
import { Callout } from "@/components/docs/callout"
import { TableOfContents } from "@/components/docs/toc"

const tocItems = [
  { id: "git-smart", title: "git-smart", level: 2 },
  { id: "git-smart-config", title: "git-smart config", level: 2 },
  { id: "git-smart-init", title: "git-smart init", level: 2 },
  { id: "git-smart-log", title: "git-smart log", level: 2 },
  { id: "git-smart-undo", title: "git-smart undo", level: 2 },
]

export default function CommandsPage() {
  return (
    <div className="flex">
      <div className="flex-1 px-4 py-8 lg:px-8 lg:py-12 max-w-3xl">
        <Prose>
          <h1>Commands</h1>
          <p className="text-xl text-muted-foreground">
            Complete reference for all Git Smart CLI commands and their options.
          </p>

          <h2 id="git-smart">git-smart</h2>
          <p>
            The main command that stages changes, generates a commit message, and commits.
          </p>

          <CodeBlock
            code="git-smart [options]"
            language="bash"
          />

          <h4>Options</h4>
          <table>
            <thead>
              <tr>
                <th>Option</th>
                <th>Alias</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>--auto</code></td>
                <td><code>-a</code></td>
                <td>Skip confirmation and commit automatically</td>
              </tr>
              <tr>
                <td><code>--push</code></td>
                <td><code>-p</code></td>
                <td>Push to remote after committing</td>
              </tr>
              <tr>
                <td><code>--message &lt;msg&gt;</code></td>
                <td><code>-m</code></td>
                <td>Override AI-generated message</td>
              </tr>
              <tr>
                <td><code>--dry-run</code></td>
                <td><code>-d</code></td>
                <td>Show what would be committed without committing</td>
              </tr>
              <tr>
                <td><code>--scope &lt;scope&gt;</code></td>
                <td><code>-s</code></td>
                <td>Force a specific scope for the commit</td>
              </tr>
              <tr>
                <td><code>--type &lt;type&gt;</code></td>
                <td><code>-t</code></td>
                <td>Force a specific commit type (feat, fix, etc.)</td>
              </tr>
              <tr>
                <td><code>--version</code></td>
                <td><code>-V</code></td>
                <td>Output version number</td>
              </tr>
              <tr>
                <td><code>--help</code></td>
                <td><code>-h</code></td>
                <td>Display help</td>
              </tr>
            </tbody>
          </table>

          <h4>Examples</h4>
          <CodeBlock
            code={`# Interactive commit
git-smart

# Auto-commit and push
git-smart -ap

# Force a fix type commit
git-smart --type fix

# Dry run to preview
git-smart --dry-run`}
            language="bash"
            showLineNumbers
          />

          <h2 id="git-smart-config">git-smart config</h2>
          <p>
            Manage Git Smart configuration.
          </p>

          <CodeBlock
            code="git-smart config [command] [options]"
            language="bash"
          />

          <h4>Subcommands</h4>
          <table>
            <thead>
              <tr>
                <th>Command</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>--init</code></td>
                <td>Create a new config file interactively</td>
              </tr>
              <tr>
                <td><code>--list</code></td>
                <td>Show current configuration</td>
              </tr>
              <tr>
                <td><code>--set &lt;key&gt; &lt;value&gt;</code></td>
                <td>Set a configuration value</td>
              </tr>
              <tr>
                <td><code>--get &lt;key&gt;</code></td>
                <td>Get a configuration value</td>
              </tr>
              <tr>
                <td><code>--reset</code></td>
                <td>Reset to default configuration</td>
              </tr>
            </tbody>
          </table>

          <h4>Examples</h4>
          <CodeBlock
            code={`# Initialize config file
git-smart config --init

# View all settings
git-smart config --list

# Change AI provider
git-smart config --set provider anthropic

# Get specific value
git-smart config --get model`}
            language="bash"
          />

          <h2 id="git-smart-init">git-smart init</h2>
          <p>
            Initialize Git Smart in the current repository. Creates a local configuration file 
            and optionally sets up Git hooks.
          </p>

          <CodeBlock
            code="git-smart init [options]"
            language="bash"
          />

          <h4>Options</h4>
          <table>
            <thead>
              <tr>
                <th>Option</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>--hooks</code></td>
                <td>Install Git hooks (commit-msg, prepare-commit-msg)</td>
              </tr>
              <tr>
                <td><code>--force</code></td>
                <td>Overwrite existing configuration</td>
              </tr>
            </tbody>
          </table>

          <h2 id="git-smart-log">git-smart log</h2>
          <p>
            View history of AI-generated commits with their original diffs.
          </p>

          <CodeBlock
            code="git-smart log [options]"
            language="bash"
          />

          <h4>Options</h4>
          <table>
            <thead>
              <tr>
                <th>Option</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>--limit &lt;n&gt;</code></td>
                <td>Number of commits to show (default: 10)</td>
              </tr>
              <tr>
                <td><code>--stats</code></td>
                <td>Show commit statistics</td>
              </tr>
            </tbody>
          </table>

          <h2 id="git-smart-undo">git-smart undo</h2>
          <p>
            Undo the last Git Smart commit. Useful when you want to regenerate a commit message.
          </p>

          <CodeBlock
            code="git-smart undo [options]"
            language="bash"
          />

          <Callout type="warning">
            This command performs a <code>git reset --soft HEAD~1</code>, keeping your changes staged. 
            It only works for the most recent commit.
          </Callout>

          <h4>Options</h4>
          <table>
            <thead>
              <tr>
                <th>Option</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>--hard</code></td>
                <td>Discard changes (use with caution)</td>
              </tr>
            </tbody>
          </table>
        </Prose>
      </div>
      <div className="hidden xl:block w-64 shrink-0 px-4 py-12">
        <TableOfContents items={tocItems} />
      </div>
    </div>
  )
}
