import {
  getUserPreferences as getDbUserPreferences,
  updateUserPreferences as updateDbUserPreferences,
  getUserBookmarks as getDbUserBookmarks,
  toggleUserBookmark as toggleDbUserBookmark,
  checkIsBookmarked as checkDbIsBookmarked,
} from "@/lib/db-service"

// Keep mock data for fallback
const mockPreferences = {
  user1: {
    categories: ["trending", "politics", "cricket"],
  },
  user2: {
    categories: ["weather", "national", "international"],
  },
}

const mockBookmarks = {
  user1: ["1", "3", "5"],
  user2: ["2", "4", "6"],
}

export async function getUserPreferences(userId: string) {
  try {
    // Try to fetch from the database
    const dbPreferences = await getDbUserPreferences(userId)

    // If we have a result from the database, return it
    if (dbPreferences) {
      return dbPreferences
    }

    // Fallback to mock data if not found in database
    return mockPreferences[userId as keyof typeof mockPreferences] || { categories: ["trending"] }
  } catch (error) {
    console.error("Error fetching user preferences:", error)
    // Fallback to mock data on error
    return mockPreferences[userId as keyof typeof mockPreferences] || { categories: ["trending"] }
  }
}

export async function updateUserPreferences(userId: string, preferences: any) {
  try {
    // Try to update in the database
    await updateDbUserPreferences(userId, preferences)
    return preferences
  } catch (error) {
    console.error("Error updating user preferences:", error)
    // Update mock data as fallback
    mockPreferences[userId as keyof typeof mockPreferences] = preferences
    return preferences
  }
}

export async function getUserBookmarks(userId: string) {
  try {
    // Try to fetch from the database
    const dbBookmarks = await getDbUserBookmarks(userId)

    // If we have a result from the database, return it
    if (dbBookmarks) {
      return dbBookmarks
    }

    // Fallback to mock data if not found in database
    return mockBookmarks[userId as keyof typeof mockBookmarks] || []
  } catch (error) {
    console.error("Error fetching user bookmarks:", error)
    // Fallback to mock data on error
    return mockBookmarks[userId as keyof typeof mockBookmarks] || []
  }
}

export async function toggleBookmark(userId: string, newsId: string) {
  try {
    // Try to toggle in the database
    return await toggleDbUserBookmark(userId, newsId)
  } catch (error) {
    console.error("Error toggling bookmark:", error)

    // Fallback to mock data on error
    const bookmarks = mockBookmarks[userId as keyof typeof mockBookmarks] || []
    const isBookmarked = bookmarks.includes(newsId)

    if (isBookmarked) {
      // Remove bookmark
      mockBookmarks[userId as keyof typeof mockBookmarks] = bookmarks.filter((id) => id !== newsId)
      return false
    } else {
      // Add bookmark
      if (!mockBookmarks[userId as keyof typeof mockBookmarks]) {
        mockBookmarks[userId as keyof typeof mockBookmarks] = []
      }
      mockBookmarks[userId as keyof typeof mockBookmarks].push(newsId)
      return true
    }
  }
}

export async function isBookmarked(userId: string, newsId: string) {
  try {
    // Try to check in the database
    return await checkDbIsBookmarked(userId, newsId)
  } catch (error) {
    console.error("Error checking bookmark status:", error)

    // Fallback to mock data on error
    const bookmarks = mockBookmarks[userId as keyof typeof mockBookmarks] || []
    return bookmarks.includes(newsId)
  }
}
