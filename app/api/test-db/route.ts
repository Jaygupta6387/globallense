import { NextResponse } from "next/server"
import { MongoClient } from "mongodb"

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/globallens"

export async function GET() {
  try {
    // Connect to MongoDB
    const client = new MongoClient(MONGODB_URI)
    await client.connect()

    // Get database stats to confirm connection
    const db = client.db()
    const stats = await db.stats()

    // Close connection
    await client.close()

    return NextResponse.json({
      success: true,
      message: "Successfully connected to MongoDB",
      databaseName: db.databaseName,
      stats,
    })
  } catch (error) {
    console.error("Error connecting to MongoDB:", error)
    return NextResponse.json(
      {
        error: "Failed to connect to MongoDB",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    )
  }
}
