import { Prose } from "@/components/docs/prose"
import { CodeBlock } from "@/components/docs/code-block"
import { Callout } from "@/components/docs/callout"
import { TableOfContents } from "@/components/docs/toc"

const tocItems = [
  { id: "openai", title: "OpenAI", level: 2 },
  { id: "anthropic", title: "Anthropic (Claude)", level: 2 },
  { id: "ollama", title: "Ollama (Local)", level: 2 },
  { id: "azure-openai", title: "Azure OpenAI", level: 2 },
  { id: "custom-providers", title: "Custom Providers", level: 2 },
]

export default function AIProvidersPage() {
  return (
    <div className="flex">
      <div className="flex-1 px-4 py-8 lg:px-8 lg:py-12 max-w-3xl">
        <Prose>
          <h1>AI Providers</h1>
          <p className="text-xl text-muted-foreground">
            Git Smart supports multiple AI providers for generating commit messages. 
            Configure your preferred provider based on your needs.
          </p>

          <h2 id="openai">OpenAI</h2>
          <p>
            OpenAI is the default provider, offering GPT-4 and GPT-3.5 models.
          </p>

          <h4>Setup</h4>
          <CodeBlock
            code={`# Set your API key
export OPENAI_API_KEY="sk-your-api-key"

# Optional: specify organization
export OPENAI_ORG_ID="org-your-org-id"`}
            language="bash"
          />

          <h4>Configuration</h4>
          <CodeBlock
            code={`{
  "ai": {
    "provider": "openai",
    "model": "gpt-4",
    "temperature": 0.7
  }
}`}
            language="json"
            filename=".git-smartrc"
          />

          <h4>Available Models</h4>
          <table>
            <thead>
              <tr>
                <th>Model</th>
                <th>Best For</th>
                <th>Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>gpt-4</code></td>
                <td>Complex changes, best quality</td>
                <td>$$</td>
              </tr>
              <tr>
                <td><code>gpt-4-turbo</code></td>
                <td>Balance of speed and quality</td>
                <td>$$</td>
              </tr>
              <tr>
                <td><code>gpt-3.5-turbo</code></td>
                <td>Fast, cost-effective</td>
                <td>$</td>
              </tr>
            </tbody>
          </table>

          <h2 id="anthropic">Anthropic (Claude)</h2>
          <p>
            Anthropic&apos;s Claude models excel at understanding code context and generating 
            clear, well-structured commit messages.
          </p>

          <h4>Setup</h4>
          <CodeBlock
            code={`export ANTHROPIC_API_KEY="sk-ant-your-api-key"`}
            language="bash"
          />

          <h4>Configuration</h4>
          <CodeBlock
            code={`{
  "ai": {
    "provider": "anthropic",
    "model": "claude-3-sonnet-20240229",
    "temperature": 0.5
  }
}`}
            language="json"
            filename=".git-smartrc"
          />

          <h4>Available Models</h4>
          <table>
            <thead>
              <tr>
                <th>Model</th>
                <th>Best For</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>claude-3-opus</code></td>
                <td>Highest quality, complex reasoning</td>
              </tr>
              <tr>
                <td><code>claude-3-sonnet</code></td>
                <td>Balanced performance (recommended)</td>
              </tr>
              <tr>
                <td><code>claude-3-haiku</code></td>
                <td>Fastest, most cost-effective</td>
              </tr>
            </tbody>
          </table>

          <h2 id="ollama">Ollama (Local)</h2>
          <p>
            Run Git Smart completely offline using Ollama with local models. 
            Perfect for air-gapped environments or privacy-conscious teams.
          </p>

          <Callout type="info" title="Install Ollama">
            First, install Ollama from <a href="https://ollama.ai">ollama.ai</a> and pull a model:
            <code>ollama pull codellama</code>
          </Callout>

          <h4>Setup</h4>
          <CodeBlock
            code={`# Set the provider
export GIT_SMART_PROVIDER="ollama"

# Optional: custom Ollama host
export OLLAMA_HOST="http://localhost:11434"`}
            language="bash"
          />

          <h4>Configuration</h4>
          <CodeBlock
            code={`{
  "ai": {
    "provider": "ollama",
    "model": "codellama",
    "host": "http://localhost:11434"
  }
}`}
            language="json"
            filename=".git-smartrc"
          />

          <h4>Recommended Models</h4>
          <table>
            <thead>
              <tr>
                <th>Model</th>
                <th>Size</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>codellama</code></td>
                <td>7B</td>
                <td>Good balance of speed and quality</td>
              </tr>
              <tr>
                <td><code>deepseek-coder</code></td>
                <td>6.7B</td>
                <td>Excellent for code understanding</td>
              </tr>
              <tr>
                <td><code>mistral</code></td>
                <td>7B</td>
                <td>Fast, general-purpose</td>
              </tr>
            </tbody>
          </table>

          <h2 id="azure-openai">Azure OpenAI</h2>
          <p>
            Enterprise customers can use Azure-hosted OpenAI models for compliance and data residency requirements.
          </p>

          <h4>Setup</h4>
          <CodeBlock
            code={`export AZURE_OPENAI_API_KEY="your-azure-api-key"
export AZURE_OPENAI_ENDPOINT="https://your-resource.openai.azure.com"
export AZURE_OPENAI_DEPLOYMENT="your-deployment-name"`}
            language="bash"
          />

          <h4>Configuration</h4>
          <CodeBlock
            code={`{
  "ai": {
    "provider": "azure",
    "deployment": "gpt-4-deployment",
    "apiVersion": "2024-02-01"
  }
}`}
            language="json"
            filename=".git-smartrc"
          />

          <h2 id="custom-providers">Custom Providers</h2>
          <p>
            Git Smart supports any OpenAI-compatible API. Configure a custom endpoint 
            for providers like Together AI, Groq, or self-hosted models.
          </p>

          <CodeBlock
            code={`{
  "ai": {
    "provider": "custom",
    "baseUrl": "https://api.together.xyz/v1",
    "model": "meta-llama/Llama-3-70b-chat-hf",
    "headers": {
      "Authorization": "Bearer $TOGETHER_API_KEY"
    }
  }
}`}
            language="json"
            filename=".git-smartrc"
          />

          <Callout type="tip">
            Environment variables in config values (like <code>$TOGETHER_API_KEY</code>) 
            are automatically expanded at runtime.
          </Callout>
        </Prose>
      </div>
      <div className="hidden xl:block w-64 shrink-0 px-4 py-12">
        <TableOfContents items={tocItems} />
      </div>
    </div>
  )
}
