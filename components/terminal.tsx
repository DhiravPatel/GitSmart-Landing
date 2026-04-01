"use client"

import { useState, useEffect } from "react"
import { Copy, Check } from "lucide-react"

interface TerminalProps {
  commands: string[]
  title?: string
  showAnimation?: boolean
  copyable?: boolean
}

export function Terminal({ commands, title = "terminal", showAnimation = false, copyable = true }: TerminalProps) {
  const [copied, setCopied] = useState(false)
  const [displayedLines, setDisplayedLines] = useState<string[]>([])
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [currentCharIndex, setCurrentCharIndex] = useState(0)

  useEffect(() => {
    if (!showAnimation) {
      setDisplayedLines(commands)
      return
    }

    if (currentLineIndex >= commands.length) {
      // Reset animation after a pause
      const timeout = setTimeout(() => {
        setDisplayedLines([])
        setCurrentLineIndex(0)
        setCurrentCharIndex(0)
      }, 3000)
      return () => clearTimeout(timeout)
    }

    const currentLine = commands[currentLineIndex]
    
    if (currentCharIndex < currentLine.length) {
      const timeout = setTimeout(() => {
        setDisplayedLines(prev => {
          const newLines = [...prev]
          newLines[currentLineIndex] = currentLine.slice(0, currentCharIndex + 1)
          return newLines
        })
        setCurrentCharIndex(prev => prev + 1)
      }, 50)
      return () => clearTimeout(timeout)
    } else {
      const timeout = setTimeout(() => {
        setCurrentLineIndex(prev => prev + 1)
        setCurrentCharIndex(0)
      }, 500)
      return () => clearTimeout(timeout)
    }
  }, [commands, showAnimation, currentLineIndex, currentCharIndex])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(commands.join('\n'))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const linesToShow = showAnimation ? displayedLines : commands

  return (
    <div className="relative group rounded-2xl overflow-hidden bg-card/50 backdrop-blur-sm border border-border">
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-secondary/50 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-xs text-muted-foreground ml-2 font-mono">{title}</span>
        </div>
        {copyable && (
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            aria-label="Copy to clipboard"
          >
            {copied ? (
              <Check className="w-4 h-4 text-primary" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        )}
      </div>
      
      {/* Terminal Content */}
      <div className="p-4 font-mono text-sm">
        {linesToShow.map((line, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="text-primary">$</span>
            <span className="text-foreground">
              {line}
              {showAnimation && index === currentLineIndex && currentCharIndex < commands[currentLineIndex]?.length && (
                <span className="inline-block w-2 h-4 bg-primary ml-0.5 animate-pulse" />
              )}
            </span>
          </div>
        ))}
        {showAnimation && currentLineIndex >= commands.length && (
          <div className="flex items-center gap-2 mt-1">
            <span className="text-primary">$</span>
            <span className="inline-block w-2 h-4 bg-primary animate-pulse" />
          </div>
        )}
      </div>
    </div>
  )
}

interface AnimatedTerminalProps {
  steps: { command: string; output?: string[] }[]
}

export function AnimatedTerminal({ steps }: AnimatedTerminalProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [showOutput, setShowOutput] = useState(false)
  const [typedCommand, setTypedCommand] = useState("")

  useEffect(() => {
    const step = steps[currentStep]
    if (!step) return

    // Type the command
    if (typedCommand.length < step.command.length) {
      const timeout = setTimeout(() => {
        setTypedCommand(step.command.slice(0, typedCommand.length + 1))
      }, 60)
      return () => clearTimeout(timeout)
    }

    // Show output after command is typed
    if (!showOutput && step.output) {
      const timeout = setTimeout(() => setShowOutput(true), 300)
      return () => clearTimeout(timeout)
    }

    // Move to next step
    if (showOutput || !step.output) {
      const timeout = setTimeout(() => {
        if (currentStep < steps.length - 1) {
          setCurrentStep(prev => prev + 1)
          setTypedCommand("")
          setShowOutput(false)
        } else {
          // Reset animation
          setTimeout(() => {
            setCurrentStep(0)
            setTypedCommand("")
            setShowOutput(false)
          }, 2000)
        }
      }, 1500)
      return () => clearTimeout(timeout)
    }
  }, [currentStep, typedCommand, showOutput, steps])

  return (
    <div className="rounded-2xl overflow-hidden bg-card/50 backdrop-blur-sm border border-border glow-effect">
      {/* Terminal Header */}
      <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <span className="text-xs text-muted-foreground ml-2 font-mono">git-smart</span>
      </div>
      
      {/* Terminal Content */}
      <div className="p-4 font-mono text-sm min-h-[200px]">
        {steps.slice(0, currentStep + 1).map((step, index) => (
          <div key={index} className="mb-3">
            <div className="flex items-center gap-2">
              <span className="text-primary">$</span>
              <span className="text-foreground">
                {index === currentStep ? typedCommand : step.command}
                {index === currentStep && typedCommand.length < step.command.length && (
                  <span className="inline-block w-2 h-4 bg-primary ml-0.5 animate-pulse" />
                )}
              </span>
            </div>
            {(index < currentStep || (index === currentStep && showOutput)) && step.output && (
              <div className="mt-1 pl-4 space-y-0.5">
                {step.output.map((line, lineIndex) => (
                  <div key={lineIndex} className="text-muted-foreground text-xs">
                    {line.startsWith('✓') ? (
                      <span className="text-green-400">{line}</span>
                    ) : line.startsWith('→') ? (
                      <span className="text-primary">{line}</span>
                    ) : (
                      line
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
        {currentStep === steps.length - 1 && showOutput && (
          <div className="flex items-center gap-2 mt-2">
            <span className="text-primary">$</span>
            <span className="inline-block w-2 h-4 bg-primary animate-pulse" />
          </div>
        )}
      </div>
    </div>
  )
}
