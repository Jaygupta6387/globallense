import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { MongoClient } from "mongodb"

// This is a development API route to seed the database with initial data
// It should be disabled or protected in production

const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://jaygupta638747:jaygupta638747@courseselling.alyhb.mongodb.net/"

// Sample news data
const newsData = [
  {
    title: "Global Climate Summit Reaches Historic Agreement",
    summary:
      "World leaders have reached a landmark agreement at the Global Climate Summit, pledging to reduce carbon emissions by 50% by 2030.",
    content:
      'In a historic move that signals a major shift in global climate policy, world leaders from over 190 countries have reached a landmark agreement at the Global Climate Summit. The agreement, which was signed after marathon negotiations that lasted for more than 48 hours, commits nations to reducing their carbon emissions by 50% by the year 2030.\n\nThe agreement also includes provisions for financial aid to developing nations to help them transition to cleaner energy sources and adapt to the impacts of climate change. Developed nations have pledged $100 billion annually to support this initiative.\n\n"This is a turning point in our fight against climate change," said UN Secretary-General António Guterres. "For the first time, we have a truly global commitment to drastically reduce emissions and work towards a sustainable future."\n\nEnvironmental activists have cautiously welcomed the agreement, though many argue that even more ambitious targets are needed to prevent the worst effects of climate change. The agreement will come into effect in 2023, giving countries time to develop detailed implementation plans.',
    image: "/placeholder.svg?height=400&width=600",
    author: "Jane Smith",
    publishedAt: new Date("2023-04-15T09:30:00Z"),
    category: "international",
  },
  {
    title: "National Elections Set for October 10",
    summary:
      "The Election Commission has announced that national elections will be held on October 10, with campaigning to begin next month.",
    content:
      'The Election Commission announced today that national elections will be held on October 10 this year. The announcement comes after weeks of speculation about the timing of the polls.\n\nAccording to the Chief Election Commissioner, nomination papers can be filed from September 1 to September 8, with scrutiny to be completed by September 15. Campaigning will officially begin on September 20 and continue until October 8, with a mandatory silence period of 48 hours before polling day.\n\n"We are fully prepared to conduct free and fair elections across the country," the Chief Election Commissioner said at a press conference. "We have already begun the process of updating voter lists and training polling staff."\n\nPolitical parties have welcomed the announcement and have started preparing their manifestos and candidate lists. The ruling party is expected to campaign on its economic record, while opposition parties are likely to focus on issues such as inflation, unemployment, and governance.\n\nAnalysts predict a closely contested election, with several key battleground states likely to determine the final outcome. Voter turnout is expected to be high, with an estimated 70% of eligible voters likely to cast their ballots.',
    image: "/placeholder.svg?height=400&width=600",
    author: "John Doe",
    publishedAt: new Date("2023-04-14T14:45:00Z"),
    category: "national",
  },
  // Add more news items as needed
]

// Sample users data
const usersData = [
  {
    name: "Demo User",
    email: "demo@example.com",
    password: bcrypt.hashSync("password123", 10),
    preferences: {
      categories: ["trending", "politics", "cricket"],
    },
    bookmarks: [],
    createdAt: new Date(),
  },
]

export async function GET() {
  // Check if this is a development environment
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Seeding is not allowed in production" }, { status: 403 })
  }

  try {
    // Connect to MongoDB
    const client = new MongoClient(MONGODB_URI)
    await client.connect()
    const db = client.db()

    // Clear existing collections
    await db.collection("news").deleteMany({})
    await db.collection("users").deleteMany({})

    // Insert news data
    const newsResult = await db.collection("news").insertMany(newsData)

    // Insert users data
    const usersResult = await db.collection("users").insertMany(usersData)

    // Close connection
    await client.close()

    return NextResponse.json({
      success: true,
      message: "Database seeded successfully",
      newsCount: newsResult.insertedCount,
      usersCount: usersResult.insertedCount,
    })
  } catch (error) {
    console.error("Error seeding database:", error)
    return NextResponse.json({ error: "Failed to seed database" }, { status: 500 })
  }
}
