"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "./auth-provider"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { Eye, EyeOff, Mail, User, Lock, Chrome } from "lucide-react"
import Link from "next/link"

export default function RegisterForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [fieldErrors, setFieldErrors] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    global: ""
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  // Importer le contexte d'authentification
  const { setUser } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    let errors = { name: "", email: "", password: "", confirmPassword: "", global: "" }
    if (!formData.name) errors.name = "Le nom est requis"
    if (!formData.email) errors.email = "L'email est requis"
    if (!formData.password) errors.password = "Le mot de passe est requis"
    if (!formData.confirmPassword) errors.confirmPassword = "La confirmation est requise"
    if (formData.password && formData.password.length < 8) errors.password = "Le mot de passe doit contenir au moins 8 caractères"
    if (formData.password !== formData.confirmPassword) errors.confirmPassword = "Les mots de passe ne correspondent pas"
    setFieldErrors(errors)
    if (Object.values(errors).some(e => e)) return

    setIsLoading(true)
    try {
      const response = await fetch("http://localhost:3001/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      })
      const data = await response.json()
      if (response.ok) {
        // Correction : stocker le token et l'utilisateur
        if (data.token && data.user) {
          localStorage.setItem("auth_token", data.token)
          if (setUser) setUser(data.user)
        }
        toast({
          title: "Compte créé avec succès",
          description: "Bienvenue sur NeoSync !",
        })
        router.push("/dashboard")
      } else {
        errors.global = data.message || "Une erreur est survenue"
        setFieldErrors(errors)
      }
    } catch (error) {
      errors.global =
        error instanceof Error
          ? error.message
          : "Impossible de créer le compte"
      setFieldErrors(errors)
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleRegister = () => {
    window.location.href = "/api/auth/google"
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background/95 to-muted/20 p-4">
      <Card className="w-full max-w-md bg-card/80 backdrop-blur-sm border-border/50 shadow-2xl">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
            Créer un compte
          </CardTitle>
          <CardDescription className="text-muted-foreground">Rejoignez notre plateforme de gestion</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            variant="outline"
            className="w-full h-11 border-border/50 hover:bg-muted/50 transition-all duration-200 bg-transparent"
            onClick={handleGoogleRegister}
            disabled={isLoading}
          >
            <Chrome className="mr-2 h-4 w-4" />
            S'inscrire avec Google
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator className="w-full" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Ou</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {fieldErrors.global && (
              <div className="text-red-500 text-sm mb-2 text-center font-semibold">
                {fieldErrors.global}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium">
                Nom complet
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="name"
                  type="text"
                  placeholder="Votre nom complet"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                    setFieldErrors((prev) => ({ ...prev, name: "" }))
                  }}
                  className="pl-10 h-11 bg-background/50 border-border/50 focus:border-primary/50 transition-colors"
                />
              </div>
              {fieldErrors.name && <p className="text-red-500 text-xs mt-1">{fieldErrors.name}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="votre@email.com"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                    setFieldErrors((prev) => ({ ...prev, email: "" }))
                  }}
                  className="pl-10 h-11 bg-background/50 border-border/50 focus:border-primary/50 transition-colors"
                />
              </div>
              {fieldErrors.email && <p className="text-red-500 text-xs mt-1">{fieldErrors.email}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium">
                Mot de passe
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, password: e.target.value }))
                    setFieldErrors((prev) => ({ ...prev, password: "" }))
                  }}
                  className="pl-10 pr-10 h-11 bg-background/50 border-border/50 focus:border-primary/50 transition-colors"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-11 px-3 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
              {fieldErrors.password && <p className="text-red-500 text-xs mt-1">{fieldErrors.password}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-sm font-medium">
                Confirmer le mot de passe
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, confirmPassword: e.target.value }))
                    setFieldErrors((prev) => ({ ...prev, confirmPassword: "" }))
                  }}
                  className="pl-10 pr-10 h-11 bg-background/50 border-border/50 focus:border-primary/50 transition-colors"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-11 px-3 hover:bg-transparent"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Eye className="h-4 w-4 text-muted-foreground" />
                  )}
                </Button>
              </div>
              {fieldErrors.confirmPassword && <p className="text-red-500 text-xs mt-1">{fieldErrors.confirmPassword}</p>}
            </div>

            {fieldErrors.global && <p className="text-red-500 text-xs mt-2 text-center">{fieldErrors.global}</p>}

            <Button
              type="submit"
              className="w-full h-11 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary/80 transition-all duration-200"
              disabled={isLoading}
            >
              {isLoading ? "Création en cours..." : "Créer le compte"}
            </Button>
          </form>

          <div className="text-center text-sm text-muted-foreground">
            Déjà un compte ?{" "}
            <Link href="/login" className="text-primary hover:text-primary/80 font-medium transition-colors">
              Se connecter
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
