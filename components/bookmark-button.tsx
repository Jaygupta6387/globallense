"use client"

import { useState, useEffect } from "react"
import { Bookmark } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/hooks/use-auth"
import { toggleBookmark, isBookmarked } from "@/lib/user-service"

interface BookmarkButtonProps {
  newsId: string
}

export function BookmarkButton({ newsId }: BookmarkButtonProps) {
  const [isActive, setIsActive] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()
  const { user, isLoading: authLoading } = useAuth()

  useEffect(() => {
    const checkBookmarkStatus = async () => {
      if (!user) {
        setIsLoading(false)
        return
      }

      try {
        const status = await isBookmarked(user.id, newsId)
        setIsActive(status)
      } catch (error) {
        console.error("Error checking bookmark status:", error)
      } finally {
        setIsLoading(false)
      }
    }

    if (!authLoading) {
      checkBookmarkStatus()
    }
  }, [newsId, user, authLoading])

  const handleToggleBookmark = async () => {
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please login to bookmark articles",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      const newStatus = await toggleBookmark(user.id, newsId)
      setIsActive(newStatus)

      toast({
        title: newStatus ? "Article bookmarked" : "Bookmark removed",
        description: newStatus
          ? "This article has been added to your bookmarks"
          : "This article has been removed from your bookmarks",
      })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update bookmark",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button
      variant="secondary"
      size="icon"
      className={`rounded-full ${isActive ? "bg-primary text-primary-foreground" : "bg-background/80 backdrop-blur-sm"}`}
      onClick={handleToggleBookmark}
      disabled={isLoading || authLoading}
    >
      <Bookmark className={`h-4 w-4 ${isActive ? "fill-current" : ""}`} />
      <span className="sr-only">{isActive ? "Remove bookmark" : "Bookmark"}</span>
    </Button>
  )
}
