import { notFound } from "next/navigation"
import type { Metadata } from "next"

import { CategoryTabs } from "@/components/category-tabs"
import { NewsList } from "@/components/news-list"
import { fetchNews } from "@/lib/news-service"

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const categoryName = getCategoryName(params.slug)

  if (!categoryName) {
    return {
      title: "Category Not Found - GlobalLens",
    }
  }

  return {
    title: `${categoryName} News - GlobalLens`,
    description: `Latest ${categoryName.toLowerCase()} news and updates from around the world`,
  }
}

function getCategoryName(slug: string): string | null {
  const categories: Record<string, string> = {
    trending: "Trending",
    cricket: "Cricket",
    politics: "Politics",
    weather: "Weather",
    national: "National",
    international: "International",
  }

  return categories[slug] || null
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const { slug } = params
  const categoryName = getCategoryName(slug)

  if (!categoryName) {
    notFound()
  }

  const news = await fetchNews(slug)

  return (
    <div className="container px-4 py-12 md:px-6">
      <h1 className="text-3xl font-bold mb-6">{categoryName} News</h1>
      <CategoryTabs activeCategory={slug} />
      <div className="mt-8">
        <NewsList news={news} />
      </div>
    </div>
  )
}
