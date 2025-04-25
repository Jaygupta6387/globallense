import Link from "next/link"
import { ArrowRight, TrendingUp } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { NewsList } from "@/components/news-list"
import { CategoryTabs } from "@/components/category-tabs"
import { fetchNews } from "@/lib/news-service"

export default async function Home() {
  const trendingNews = await fetchNews("trending")

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-neutral-50 to-white dark:from-gray-900 dark:to-gray-950">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  GlobalLens News
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                  Your window to the world. Stay informed with real-time news updates tailored to your interests.
                </p>
              </div>
              <div className="space-x-4">
                <Link href="/auth/register">
                  <Button className="px-8">Get Started</Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" className="px-8">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="container px-4 py-12 md:px-6">
          <CategoryTabs />

          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                <TrendingUp className="h-6 w-6" />
                Trending Now
              </h2>
              <Link href="/category/trending">
                <Button variant="ghost" className="gap-1">
                  View All <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <NewsList news={trendingNews} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Personalized Feed</CardTitle>
                <CardDescription>Get news tailored to your interests</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Create an account to customize your news feed based on your preferences and interests.
                </p>
              </CardContent>
              <CardFooter>
                <Link href="/auth/register" className="w-full">
                  <Button className="w-full">Sign Up</Button>
                </Link>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Bookmark Articles</CardTitle>
                <CardDescription>Save articles to read later</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Bookmark interesting articles and access them anytime from your personal dashboard.
                </p>
              </CardContent>
              <CardFooter>
                <Link href="/auth/login" className="w-full">
                  <Button variant="outline" className="w-full">
                    Login
                  </Button>
                </Link>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Real-time Updates</CardTitle>
                <CardDescription>Never miss important news</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Our platform delivers real-time news updates as events unfold around the world.
                </p>
              </CardContent>
              <CardFooter>
                <Link href="/about" className="w-full">
                  <Button variant="outline" className="w-full">
                    Learn More
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </section>
      </main>
    </div>
  )
}
