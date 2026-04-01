import { Prose } from "@/components/docs/prose"
import { CodeBlock } from "@/components/docs/code-block"
import { Callout } from "@/components/docs/callout"
import { TableOfContents } from "@/components/docs/toc"

const tocItems = [
  { id: "config-file-location", title: "Config File Location", level: 2 },
  { id: "configuration-options", title: "Configuration Options", level: 2 },
  { id: "ai-settings", title: "AI Settings", level: 3 },
  { id: "commit-settings", title: "Commit Settings", level: 3 },
  { id: "behavior-settings", title: "Behavior Settings", level: 3 },
  { id: "example-configurations", title: "Example Configurations", level: 2 },
]

export default function ConfigFilePage() {
  return (
    <div className="flex">
      <div className="flex-1 px-4 py-8 lg:px-8 lg:py-12 max-w-3xl">
        <Prose>
          <h1>Configuration File</h1>
          <p className="text-xl text-muted-foreground">
            Customize Git Smart behavior using a configuration file. Settings can be global or per-repository.
          </p>

          <h2 id="config-file-location">Config File Location</h2>
          <p>Git Smart looks for configuration in the following order:</p>
          <ol>
            <li><code>.git-smartrc</code> in the current repository (highest priority)</li>
            <li><code>~/.config/git-smart/config.json</code> (user config)</li>
            <li><code>~/.git-smartrc</code> (legacy location)</li>
            <li>Environment variables</li>
          </ol>

          <p>Create a config file interactively:</p>
          <CodeBlock
            code="git-smart config --init"
            language="bash"
          />

          <h2 id="configuration-options">Configuration Options</h2>

          <h3 id="ai-settings">AI Settings</h3>
          <CodeBlock
            code={`{
  "ai": {
    "provider": "openai",
    "model": "gpt-4",
    "temperature": 0.7,
    "maxTokens": 500
  }
}`}
            language="json"
            filename=".git-smartrc"
          />

          <table>
            <thead>
              <tr>
                <th>Option</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>provider</code></td>
                <td>string</td>
                <td><code>openai</code></td>
                <td>AI provider: openai, anthropic, ollama</td>
              </tr>
              <tr>
                <td><code>model</code></td>
                <td>string</td>
                <td><code>gpt-4</code></td>
                <td>Model name for the provider</td>
              </tr>
              <tr>
                <td><code>temperature</code></td>
                <td>number</td>
                <td><code>0.7</code></td>
                <td>Creativity (0.0 - 1.0)</td>
              </tr>
              <tr>
                <td><code>maxTokens</code></td>
                <td>number</td>
                <td><code>500</code></td>
                <td>Maximum tokens in response</td>
              </tr>
            </tbody>
          </table>

          <h3 id="commit-settings">Commit Settings</h3>
          <CodeBlock
            code={`{
  "commit": {
    "type": "conventional",
    "scopes": ["api", "ui", "core", "docs"],
    "maxSubjectLength": 72,
    "includeBody": true,
    "includeFooter": false
  }
}`}
            language="json"
            filename=".git-smartrc"
          />

          <table>
            <thead>
              <tr>
                <th>Option</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>type</code></td>
                <td>string</td>
                <td><code>conventional</code></td>
                <td>Commit style: conventional, simple</td>
              </tr>
              <tr>
                <td><code>scopes</code></td>
                <td>array</td>
                <td><code>[]</code></td>
                <td>Allowed scopes for commits</td>
              </tr>
              <tr>
                <td><code>maxSubjectLength</code></td>
                <td>number</td>
                <td><code>72</code></td>
                <td>Max characters for subject line</td>
              </tr>
              <tr>
                <td><code>includeBody</code></td>
                <td>boolean</td>
                <td><code>true</code></td>
                <td>Include commit body with details</td>
              </tr>
              <tr>
                <td><code>includeFooter</code></td>
                <td>boolean</td>
                <td><code>false</code></td>
                <td>Include footer (breaking changes, etc.)</td>
              </tr>
            </tbody>
          </table>

          <h3 id="behavior-settings">Behavior Settings</h3>
          <CodeBlock
            code={`{
  "behavior": {
    "autoStage": true,
    "autoPush": false,
    "interactive": true,
    "emoji": false,
    "signoff": false
  }
}`}
            language="json"
            filename=".git-smartrc"
          />

          <table>
            <thead>
              <tr>
                <th>Option</th>
                <th>Type</th>
                <th>Default</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>autoStage</code></td>
                <td>boolean</td>
                <td><code>true</code></td>
                <td>Automatically stage modified files</td>
              </tr>
              <tr>
                <td><code>autoPush</code></td>
                <td>boolean</td>
                <td><code>false</code></td>
                <td>Push after every commit</td>
              </tr>
              <tr>
                <td><code>interactive</code></td>
                <td>boolean</td>
                <td><code>true</code></td>
                <td>Show confirmation prompt</td>
              </tr>
              <tr>
                <td><code>emoji</code></td>
                <td>boolean</td>
                <td><code>false</code></td>
                <td>Use gitmoji in commit messages</td>
              </tr>
              <tr>
                <td><code>signoff</code></td>
                <td>boolean</td>
                <td><code>false</code></td>
                <td>Add Signed-off-by line</td>
              </tr>
            </tbody>
          </table>

          <h2 id="example-configurations">Example Configurations</h2>

          <Callout type="tip" title="Personal Workflow">
            Configuration for solo developers who want quick, auto-committed changes:
          </Callout>

          <CodeBlock
            code={`{
  "ai": {
    "provider": "openai",
    "model": "gpt-4",
    "temperature": 0.5
  },
  "behavior": {
    "autoStage": true,
    "autoPush": true,
    "interactive": false
  }
}`}
            language="json"
            filename=".git-smartrc"
            showLineNumbers
          />

          <Callout type="tip" title="Team Project">
            Strict configuration for team projects with conventional commits:
          </Callout>

          <CodeBlock
            code={`{
  "ai": {
    "provider": "anthropic",
    "model": "claude-3-sonnet",
    "temperature": 0.3
  },
  "commit": {
    "type": "conventional",
    "scopes": ["api", "web", "mobile", "shared"],
    "maxSubjectLength": 50,
    "includeBody": true
  },
  "behavior": {
    "interactive": true,
    "signoff": true
  }
}`}
            language="json"
            filename=".git-smartrc"
            showLineNumbers
          />
        </Prose>
      </div>
      <div className="hidden xl:block w-64 shrink-0 px-4 py-12">
        <TableOfContents items={tocItems} />
      </div>
    </div>
  )
}
