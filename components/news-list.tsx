import Link from "next/link"
import Image from "next/image"
import { formatDate } from "@/lib/utils"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { BookmarkButton } from "@/components/bookmark-button"

interface NewsItem {
  id: string
  title: string
  summary: string
  image: string
  author: string
  publishedAt: string
  category: string
}

interface NewsListProps {
  news: NewsItem[]
}

export function NewsList({ news }: NewsListProps) {
  if (!news || news.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No news articles found</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {news.map((item) => (
        <Card key={item.id} className="overflow-hidden flex flex-col h-full">
          <div className="relative aspect-video">
            <Image
              src={item.image || "/placeholder.svg?height=400&width=600"}
              alt={item.title}
              fill
              className="object-cover"
            />
            <div className="absolute top-2 right-2">
              <BookmarkButton newsId={item.id} />
            </div>
          </div>
          <CardContent className="flex-1 pt-4">
            <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
              <span className="capitalize">{item.category}</span>
              <span>{formatDate(item.publishedAt)}</span>
            </div>
            <Link href={`/news/${item.id}`} className="group">
              <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-2">
                {item.title}
              </h3>
              <p className="text-muted-foreground text-sm line-clamp-3">{item.summary}</p>
            </Link>
          </CardContent>
          <CardFooter className="text-sm text-muted-foreground pt-0">By {item.author}</CardFooter>
        </Card>
      ))}
    </div>
  )
}
