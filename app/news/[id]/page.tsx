import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { ArrowLeft, Share2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { fetchNewsById, fetchRelatedNews } from "@/lib/news-service"
import { formatDate } from "@/lib/utils"
import { NewsList } from "@/components/news-list"
import { BookmarkButton } from "@/components/bookmark-button"
import { ReactElement, JSXElementConstructor, ReactNode, ReactPortal, Key } from "react"

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const news = await fetchNewsById(params.id)

  if (!news) {
    return {
      title: "Article Not Found - GlobalLens",
    }
  }

  return {
    title: `${news.title} - GlobalLens`,
    description: news.summary,
  }
}

export default async function NewsDetailPage({ params }: { params: { id: string } }) {
  const news = await fetchNewsById(params.id)

  if (!news) {
    notFound()
  }

  const relatedNews = await fetchRelatedNews(news.category, news.id)

  return (
    <div className="container px-4 py-12 md:px-6">
      <Link href={`/category/${news.category}`}>
        <Button variant="ghost" className="mb-6 gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to {news.category.charAt(0).toUpperCase() + news.category.slice(1)}{" "}
          News
        </Button>
      </Link>

      <article className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{news.title}</h1>
          <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-6">
            <div className="flex items-center gap-4">
              <span>By {news.author}</span>
              <span>{formatDate(news.publishedAt)}</span>
              <span className="capitalize">{news.category}</span>
            </div>
            <div className="flex items-center gap-2">
              <BookmarkButton newsId={news.id} />
              <Button variant="ghost" size="icon">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="relative w-full aspect-video mb-8 rounded-lg overflow-hidden">
            <Image
              src={news.image || "/placeholder.svg?height=600&width=1200"}
              alt={news.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="prose dark:prose-invert max-w-none">
            {news.content.split("\n\n").map((paragraph: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined, index: Key | null | undefined) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        <Separator className="my-12" />

        <div>
          <h2 className="text-2xl font-bold mb-6">Related Articles</h2>
          <NewsList news={relatedNews} />
        </div>
      </article>
    </div>
  )
}
