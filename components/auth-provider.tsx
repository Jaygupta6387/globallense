"use client"

import { createContext, useEffect, useState, type ReactNode } from "react"
import { getCurrentUser } from "@/lib/auth-service"

interface User {
  id: string
  name: string
  email: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  login: async () => {},
  register: async () => {},
  logout: async () => {},
})

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      try {
        const currentUser = await getCurrentUser()
        setUser(currentUser)
      } catch (error) {
        console.error("Failed to get current user:", error)
        setUser(null)
      } finally {
        setIsLoading(false)
      }
    }

    initAuth()
  }, [])

  const login = async (email: string, password: string) => {
    // This is implemented in auth-service.ts
    const user = await import("@/lib/auth-service").then((mod) => mod.login(email, password))
    setUser(user)
  }

  const register = async (name: string, email: string, password: string) => {
    // This is implemented in auth-service.ts
    await import("@/lib/auth-service").then((mod) => mod.register(name, email, password))
  }

  const logout = async () => {
    // This is implemented in auth-service.ts
    await import("@/lib/auth-service").then((mod) => mod.logout())
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>{children}</AuthContext.Provider>
}
