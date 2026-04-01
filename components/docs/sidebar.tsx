"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { ChevronRight } from "lucide-react"

type NavItem = {
  title: string
  href?: string
  items?: NavItem[]
}

const navigation: NavItem[] = [
  {
    title: "Getting Started",
    items: [
      { title: "Introduction", href: "/docs" },
      { title: "Installation", href: "/docs/installation" },
      { title: "Quick Start", href: "/docs/quick-start" },
    ],
  },
  {
    title: "Core Concepts",
    items: [
      { title: "AI Providers", href: "/docs/ai-providers" },
    ],
  },
  {
    title: "CLI Reference",
    items: [
      { title: "Commands", href: "/docs/commands" },
    ],
  },
  {
    title: "Configuration",
    items: [
      { title: "Config File", href: "/docs/config-file" },
    ],
  },
]

function NavGroup({ group, pathname }: { group: NavItem; pathname: string }) {
  return (
    <div className="pb-4">
      <h4 className="mb-1 rounded-md px-2 py-1 text-sm font-semibold text-foreground">
        {group.title}
      </h4>
      {group.items && (
        <div className="grid grid-flow-row auto-rows-max text-sm">
          {group.items.map((item) => (
            <Link
              key={item.href}
              href={item.href || "#"}
              className={cn(
                "group flex w-full items-center rounded-md border border-transparent px-2 py-1.5 hover:text-foreground transition-colors",
                pathname === item.href
                  ? "font-medium text-primary"
                  : "text-muted-foreground"
              )}
            >
              {item.title}
              {pathname === item.href && (
                <ChevronRight className="ml-auto h-3 w-3" />
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export function DocsSidebar() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const currentPath = mounted ? pathname : ""

  return (
    <aside className="fixed top-14 z-30 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 lg:sticky lg:block border-r border-border">
      <div className="h-full overflow-y-auto py-6 pr-6 pl-4">
        <div className="space-y-1">
          {navigation.map((group) => (
            <NavGroup key={group.title} group={group} pathname={currentPath} />
          ))}
        </div>
      </div>
    </aside>
  )
}
