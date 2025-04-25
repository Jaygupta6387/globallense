'use server';
import { jwtVerify, SignJWT } from "jose"
import { cookies } from "next/headers"
import bcrypt from "bcryptjs"
import { getUserByEmail, createUser } from "@/lib/db-service"

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "fallback-secret-key-for-development")
const COOKIE_NAME = "globallens_auth_token"

export async function login(email: string, password: string) {
  const user = await getUserByEmail(email)

  if (!user) {
    throw new Error("Invalid email or password")
  }

  const isPasswordValid = await bcrypt.compare(password, user.password)

  if (!isPasswordValid) {
    throw new Error("Invalid email or password")
  }

  // Create JWT token
  const token = await new SignJWT({
    id: user.id,
    name: user.name,
    email: user.email,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(JWT_SECRET)

  // Set cookie in browser
  ;(await
    // Set cookie in browser
    cookies()).set({
    name: COOKIE_NAME,
    value: token,
    httpOnly: true,
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  })

  return {
    id: user.id,
    name: user.name,
    email: user.email,
  }
}

export async function register(name: string, email: string, password: string) {
  // Check if user already exists
  const existingUser = await getUserByEmail(email)

  if (existingUser) {
    throw new Error("Email already in use")
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10)

  // Create user in database
  const user = await createUser({
    name,
    email,
    password: hashedPassword,
  })

  return user
}

export async function logout() {
  (await cookies()).delete(COOKIE_NAME)
}

export async function getCurrentUser() {
  const token = (await cookies()).get(COOKIE_NAME)?.value

  if (!token) {
    return null
  }

  try {
    const verified = await jwtVerify(token, JWT_SECRET)
    return verified.payload as {
      id: string
      name: string
      email: string
    }
  } catch (error) {
    console.error("Token verification failed:", error)
    return null
  }
}
