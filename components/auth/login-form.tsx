"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "./auth-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { Loader2, Mail, Lock, Chrome, Package } from "lucide-react"
import { useRouter } from "next/navigation"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({ email: "", password: "", global: "" })
  const { login, loginWithGoogle } = useAuth()
  const { toast } = useToast()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errors = { email: "", password: "", global: "" }
    if (!email) errors.email = "L'email est requis"
    if (!password) errors.password = "Le mot de passe est requis"
    setFieldErrors(errors)
    if (errors.email || errors.password) return
    setIsLoading(true)
    try {
      await login(email, password)
      toast({
        title: "Connexion réussie",
        description: "Bienvenue dans StockFlow !",
      })
      router.push("/dashboard")
    } catch (error) {
      errors.global = error instanceof Error ? error.message : "Une erreur est survenue"
      setFieldErrors(errors)
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setIsLoading(true)
    try {
      await loginWithGoogle()
    } catch (error) {
      toast({
        title: "Erreur de connexion",
        description: "Impossible de se connecter avec Google",
        variant: "destructive",
      })
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto shadow-xl border-border/40">
      <CardHeader className="space-y-3 text-center pb-6">
        <div className="flex items-center justify-center mb-2">
          <div className="relative">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
              <Package className="w-7 h-7 text-primary-foreground" strokeWidth={2.5} />
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-accent rounded-full border-2 border-card"></div>
          </div>
        </div>
        <div className="space-y-2">
          <CardTitle className="text-3xl font-bold tracking-tight text-balance">Bienvenue sur StockFlow</CardTitle>
          <CardDescription className="text-base text-muted-foreground leading-relaxed">
            Connectez-vous pour gérer vos stocks et commandes
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-6 px-6 pb-8">
        <Button
          variant="outline"
          className="w-full h-12 border-border hover:bg-accent/50 hover:border-accent-foreground/20 transition-all duration-200 font-medium bg-transparent"
          onClick={handleGoogleLogin}
          disabled={isLoading}
        >
          <Chrome className="mr-2 h-5 w-5" />
          Continuer avec Google
        </Button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <Separator className="w-full" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-3 text-muted-foreground font-medium tracking-wider">Ou par email</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {fieldErrors.global && (
            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3 text-destructive text-sm text-center font-medium">
              {fieldErrors.global}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-semibold text-foreground">
              Adresse email
            </Label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                id="email"
                type="email"
                placeholder="nom@entreprise.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setFieldErrors((prev) => ({ ...prev, email: "" }))
                }}
                className="pl-10 h-12 bg-background border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
            {fieldErrors.email && (
              <p className="text-destructive text-xs mt-1.5 font-medium flex items-center gap-1">
                <span className="inline-block w-1 h-1 rounded-full bg-destructive"></span>
                {fieldErrors.email}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-sm font-semibold text-foreground">
                Mot de passe
              </Label>
              <Button
                variant="link"
                className="p-0 h-auto text-xs text-primary hover:text-primary/80 font-medium"
                type="button"
              >
                Mot de passe oublié ?
              </Button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setFieldErrors((prev) => ({ ...prev, password: "" }))
                }}
                className="pl-10 h-12 bg-background border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
              />
            </div>
            {fieldErrors.password && (
              <p className="text-destructive text-xs mt-1.5 font-medium flex items-center gap-1">
                <span className="inline-block w-1 h-1 rounded-full bg-destructive"></span>
                {fieldErrors.password}
              </p>
            )}
          </div>

          <Button
            type="submit"
            className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base shadow-lg hover:shadow-xl transition-all duration-200 mt-6"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Connexion en cours...
              </>
            ) : (
              "Se connecter"
            )}
          </Button>
        </form>

        <div className="text-center pt-4 border-t border-border/50">
          <p className="text-sm text-muted-foreground">
            Pas encore de compte ?{" "}
            <Button variant="link" className="p-0 h-auto text-primary hover:text-primary/80 font-semibold">
              Créer un compte gratuitement
            </Button>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
