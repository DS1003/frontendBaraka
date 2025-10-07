"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import { useRouter } from "next/navigation"

interface User {
  id: string
  email: string
  name: string
  role: "admin" | "user"
  avatar?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  loginWithGoogle: () => Promise<void>
  logout: () => void
  loading: boolean
  setUser: (user: User | null) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem("auth_token")
    if (token) {
      fetch("http://localhost:3001/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then(async (res) => {
          if (res.ok) {
            const { user } = await res.json()
            setUser(user)
          } else {
            setUser(null)
            localStorage.removeItem("auth_token")
          }
        })
        .catch(() => {
          setUser(null)
          localStorage.removeItem("auth_token")
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const fetchUser = async (token: string) => {
    // À adapter : le backend n'a pas de /auth/me, il faut soit l'ajouter, soit décoder le token côté frontend
    // Pour l'instant, on ne fait rien ici
    setUser(null)
    setLoading(false)
  }

  const login = async (email: string, password: string) => {
    try {
      const response = await fetch("http://localhost:3001/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      })

      if (response.ok) {
        const { token, user } = await response.json()
        localStorage.setItem("auth_token", token)
        // Ajout : stocker le token dans un cookie pour le middleware
        document.cookie = `token=${token}; path=/;`;
        setUser(user)
        router.push("/dashboard")
      } else {
        const error = await response.json()
        throw new Error(error.message || "Erreur de connexion")
      }
    } catch (error) {
      throw error
    }
  }

  const loginWithGoogle = async () => {
    try {
      // Redirige vers la route Next.js qui gère le proxy Google OAuth
      window.location.href = "/api/auth/google"
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
  localStorage.removeItem("auth_token")
  document.cookie = "token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  setUser(null)
  // Optionnel : forcer le rechargement pour nettoyer le contexte
  router.push("/login")
  }

  return (
    <AuthContext.Provider value={{ user, login, loginWithGoogle, logout, loading, setUser }}>{children}</AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
