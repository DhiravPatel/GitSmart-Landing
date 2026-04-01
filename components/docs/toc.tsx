"use client"

import { cn } from "@/lib/utils"

interface TocItem {
  id: string
  title: string
  level: number
}

interface TableOfContentsProps {
  items: TocItem[]
}

export function TableOfContents({ items }: TableOfContentsProps) {
  return (
    <div className="hidden xl:block">
      <div className="sticky top-20">
        <p className="font-medium text-sm text-foreground mb-3">On This Page</p>
        <nav className="text-sm">
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={cn(
                    "block text-muted-foreground hover:text-foreground transition-colors",
                    item.level === 3 && "pl-4"
                  )}
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}
