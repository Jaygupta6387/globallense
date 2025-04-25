'use server';
import { MongoClient, ObjectId } from "mongodb"

// MongoDB connection string
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/globallens"

// Cached connection
let cachedClient: MongoClient | null = null
let cachedDb: any = null

async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb }
  }

  const client = new MongoClient(MONGODB_URI)
  await client.connect()
  const db = client.db()

  cachedClient = client
  cachedDb = db

  return { client, db }
}

// User related functions
export async function getUserByEmail(email: string) {
  const { db } = await connectToDatabase()
  return db.collection("users").findOne({ email })
}

export async function getUserById(id: string) {
  const { db } = await connectToDatabase()
  return db.collection("users").findOne({ _id: new ObjectId(id) })
}

export async function createUser(userData: { name: string; email: string; password: string }) {
  const { db } = await connectToDatabase()

  const result = await db.collection("users").insertOne({
    ...userData,
    preferences: {
      categories: ["trending"],
    },
    bookmarks: [],
    createdAt: new Date(),
  })

  return {
    id: result.insertedId.toString(),
    ...userData,
  }
}

// News related functions
export async function getNewsByCategory(category: string, limit = 10) {
  const { db } = await connectToDatabase()
  return db.collection("news").find({ category }).sort({ publishedAt: -1 }).limit(limit).toArray()
}

export async function getNewsById(id: string) {
  const { db } = await connectToDatabase()
  return db.collection("news").findOne({ _id: new ObjectId(id) })
}

export async function getNewsByIds(ids: string[]) {
  if (!ids.length) return []

  const { db } = await connectToDatabase()
  const objectIds = ids.map((id) => new ObjectId(id))

  return db
    .collection("news")
    .find({ _id: { $in: objectIds } })
    .toArray()
}

export async function getRelatedNews(category: string, currentId: string, limit = 3) {
  const { db } = await connectToDatabase()
  return db
    .collection("news")
    .find({
      category,
      _id: { $ne: new ObjectId(currentId) },
    })
    .sort({ publishedAt: -1 })
    .limit(limit)
    .toArray()
}

// User preferences and bookmarks
export async function getUserPreferences(userId: string) {
  const { db } = await connectToDatabase()
  const user = await db.collection("users").findOne({ _id: new ObjectId(userId) })
  return user?.preferences || { categories: [] }
}

export async function updateUserPreferences(userId: string, preferences: any) {
  const { db } = await connectToDatabase()
  await db.collection("users").updateOne({ _id: new ObjectId(userId) }, { $set: { preferences } })
  return preferences
}

export async function getUserBookmarks(userId: string) {
  const { db } = await connectToDatabase()
  const user = await db.collection("users").findOne({ _id: new ObjectId(userId) })
  return user?.bookmarks || []
}

export async function toggleUserBookmark(userId: string, newsId: string) {
  const { db } = await connectToDatabase()
  const user = await db.collection("users").findOne({ _id: new ObjectId(userId) })

  const bookmarks = user?.bookmarks || []
  const newsObjectId = new ObjectId(newsId)

  // Check if already bookmarked
  const isBookmarked = bookmarks.some((id: ObjectId) => id.toString() === newsId)

  if (isBookmarked) {
    // Remove bookmark
    await db.collection("users").updateOne({ _id: new ObjectId(userId) }, { $pull: { bookmarks: newsObjectId } })
    return false
  } else {
    // Add bookmark
    await db.collection("users").updateOne({ _id: new ObjectId(userId) }, { $addToSet: { bookmarks: newsObjectId } })
    return true
  }
}

export async function checkIsBookmarked(userId: string, newsId: string) {
  const { db } = await connectToDatabase()
  const user = await db.collection("users").findOne({ _id: new ObjectId(userId) })

  if (!user || !user.bookmarks) return false

  return user.bookmarks.some((id: ObjectId) => id.toString() === newsId)
}
