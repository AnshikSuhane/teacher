"use client"

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from "react"
import type { User } from "@/lib/data"

interface AuthContextType {
  user: User | null
  login: (user: User) => void
  logout: () => void
  isAuthenticated: boolean
  isHydrated: boolean
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
  isAuthenticated: false,
  isHydrated: false,
})

const AUTH_KEY = "savra_auth_user"

function getStoredUser(): User | null {
  if (typeof window === "undefined") return null
  try {
    const raw = sessionStorage.getItem(AUTH_KEY)
    if (!raw) return null
    return JSON.parse(raw) as User
  } catch {
    return null
  }
}

function storeUser(user: User | null) {
  if (typeof window === "undefined") return
  if (user) {
    sessionStorage.setItem(AUTH_KEY, JSON.stringify(user))
  } else {
    sessionStorage.removeItem(AUTH_KEY)
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isHydrated, setIsHydrated] = useState(false)

  // Hydrate from sessionStorage on mount
  useEffect(() => {
    const stored = getStoredUser()
    if (stored) {
      setUser(stored)
    }
    setIsHydrated(true)
  }, [])

  const login = useCallback((u: User) => {
    setUser(u)
    storeUser(u)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    storeUser(null)
  }, [])

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isAuthenticated: !!user, isHydrated }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
