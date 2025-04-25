"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

interface CategoryTabsProps {
  activeCategory?: string
}

export function CategoryTabs({ activeCategory }: CategoryTabsProps) {
  const pathname = usePathname()

  const categories = [
    { name: "Trending", slug: "trending" },
    { name: "Politics", slug: "politics" },
    { name: "Cricket", slug: "cricket" },
    { name: "Weather", slug: "weather" },
    { name: "National", slug: "national" },
    { name: "International", slug: "international" },
  ]

  return (
    <div className="flex overflow-x-auto pb-2 mb-6 scrollbar-hide">
      <div className="flex space-x-1">
        {categories.map((category) => {
          const isActive = activeCategory ? category.slug === activeCategory : pathname === `/category/${category.slug}`

          return (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
                isActive ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80 text-muted-foreground",
              )}
            >
              {category.name}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
