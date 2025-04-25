"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { NewsList } from "@/components/news-list"
import { Skeleton } from "@/components/ui/skeleton"
import { getUserBookmarks, getUserPreferences } from "@/lib/user-service"
import { fetchNewsByIds, fetchNewsByCategories } from "@/lib/news-service"
import { useAuth } from "@/hooks/use-auth"
import { PreferencesForm } from "@/components/preferences-form"

export default function DashboardPage() {
  const { user, isLoading: authLoading } = useAuth()
  const [bookmarkedNews, setBookmarkedNews] = useState([])
  const [personalizedNews, setPersonalizedNews] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth/login")
    }

    if (user) {
      const fetchData = async () => {
        try {
          // Fetch user bookmarks
          const bookmarkIds = await getUserBookmarks(user.id)
          const bookmarkedNewsData = await fetchNewsByIds(bookmarkIds)
          setBookmarkedNews(bookmarkedNewsData)

          // Fetch user preferences and get personalized news
          const preferences = await getUserPreferences(user.id)
          const personalizedNewsData = await fetchNewsByCategories(preferences.categories)
          setPersonalizedNews(personalizedNewsData)
        } catch (error) {
          console.error("Error fetching user data:", error)
        } finally {
          setIsLoading(false)
        }
      }

      fetchData()
    }
  }, [user, authLoading, router])

  if (authLoading || isLoading) {
    return (
      <div className="container px-4 py-12 md:px-6">
        <Skeleton className="h-12 w-[250px] mb-6" />
        <div className="grid gap-6">
          <Skeleton className="h-[400px] w-full" />
        </div>
      </div>
    )
  }

  return (
    <div className="container px-4 py-12 md:px-6">
      <h1 className="text-3xl font-bold mb-6">Your Dashboard</h1>

      <Tabs defaultValue="personalized" className="w-full">
        <TabsList className="grid w-full md:w-[400px] grid-cols-3">
          <TabsTrigger value="personalized">For You</TabsTrigger>
          <TabsTrigger value="bookmarks">Bookmarks</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
        </TabsList>

        <TabsContent value="personalized" className="mt-6">
          <h2 className="text-2xl font-semibold mb-4">Personalized News</h2>
          {personalizedNews.length > 0 ? (
            <NewsList news={personalizedNews} />
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>No personalized news yet</CardTitle>
                <CardDescription>Update your preferences to get news tailored to your interests</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Go to the Preferences tab to select your favorite news categories.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="bookmarks" className="mt-6">
          <h2 className="text-2xl font-semibold mb-4">Your Bookmarks</h2>
          {bookmarkedNews.length > 0 ? (
            <NewsList news={bookmarkedNews} />
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>No bookmarks yet</CardTitle>
                <CardDescription>You haven't bookmarked any articles yet</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Browse news articles and click the bookmark icon to save them for later.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="preferences" className="mt-6">
          <h2 className="text-2xl font-semibold mb-4">Your Preferences</h2>
          <PreferencesForm userId={user.id} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
