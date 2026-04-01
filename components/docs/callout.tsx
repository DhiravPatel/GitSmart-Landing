import { cn } from "@/lib/utils"
import { AlertCircle, Info, Lightbulb, AlertTriangle } from "lucide-react"

type CalloutType = "info" | "warning" | "tip" | "danger"

interface CalloutProps {
  type?: CalloutType
  title?: string
  children: React.ReactNode
}

const calloutStyles: Record<CalloutType, { icon: React.ElementType; className: string }> = {
  info: {
    icon: Info,
    className: "border-blue-500/30 bg-blue-500/10 [&_svg]:text-blue-400",
  },
  warning: {
    icon: AlertTriangle,
    className: "border-yellow-500/30 bg-yellow-500/10 [&_svg]:text-yellow-400",
  },
  tip: {
    icon: Lightbulb,
    className: "border-primary/30 bg-primary/10 [&_svg]:text-primary",
  },
  danger: {
    icon: AlertCircle,
    className: "border-red-500/30 bg-red-500/10 [&_svg]:text-red-400",
  },
}

export function Callout({ type = "info", title, children }: CalloutProps) {
  const { icon: Icon, className } = calloutStyles[type]

  return (
    <div
      className={cn(
        "my-6 flex gap-3 rounded-lg border p-4",
        className
      )}
    >
      <Icon className="h-5 w-5 shrink-0 mt-0.5" />
      <div className="min-w-0">
        {title && (
          <p className="font-medium text-foreground mb-1">{title}</p>
        )}
        <div className="text-sm text-muted-foreground [&_p]:mb-0">{children}</div>
      </div>
    </div>
  )
}
