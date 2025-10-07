"use client"


import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/components/auth/auth-provider"
import { Loader2, AlertCircle } from "lucide-react"

export default function GoogleCallbackPage() {
  const router = useRouter()
  const { setUser } = useAuth()
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const token = params.get("token")
    if (token) {
      localStorage.setItem("auth_token", token)
      document.cookie = `token=${token}; path=/;`
      fetch("http://localhost:3001/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(async (res) => {
          if (res.ok) {
            const { user } = await res.json()
            setUser(user)
            router.push("/dashboard")
          } else {
            setError("Impossible de récupérer le profil utilisateur. Veuillez vérifier votre compte Google ou réessayer.")
          }
        })
        .catch(() => setError("Erreur de connexion au serveur. Veuillez réessayer plus tard."))
    } else {
      setError("Token Google manquant ou invalide. Vérifiez la configuration OAuth côté backend et Google Console.")
    }
  }, [setUser, router])

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <AlertCircle className="h-10 w-10 text-destructive animate-shake" />
        <span className="text-lg text-destructive font-semibold">{error}</span>
        <button
          className="mt-4 px-4 py-2 rounded bg-primary text-primary-foreground hover:bg-primary/80 transition"
          onClick={() => router.push("/login")}
        >Retour à la connexion</button>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <Loader2 className="h-10 w-10 animate-spin text-primary" />
      <span className="text-lg text-muted-foreground font-medium">Connexion Google en cours...</span>
    </div>
  )
}
