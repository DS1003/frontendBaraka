"use client"

import { useAuth } from "@/components/auth/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ArrowRight,
  BarChart3,
  Package,
  ShoppingCart,
  CheckCircle,
  Shield,
  Star,
  Users,
  TrendingUp,
  Clock,
  Target,
  Sparkles,
  Lock,
  Upload,
  ImageIcon,
  AlertTriangle,
  Send as Sync,
  Mail,
  Eye,
  Key,
  Server,
  Monitor,
  HelpCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { useState } from "react"

export default function HomePage() {
  const { user } = useAuth()
  const router = useRouter()
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  useEffect(() => {
    if (user) {
      router.push("/dashboard")
    }
  }, [user, router])

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-background w-full relative overflow-hidden">
      <div className="fixed inset-0 grid-pattern opacity-30"></div>
      <div className="fixed inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>

      <div className="fixed top-20 left-10 w-32 h-32 bg-primary/20 rounded-full blur-3xl animate-float"></div>
      <div
        className="fixed top-40 right-20 w-48 h-48 bg-accent/20 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="fixed bottom-40 left-20 w-40 h-40 bg-chart-3/20 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "4s" }}
      ></div>

      <nav className="sticky top-0 z-50 w-full border-b border-border/40 glass-effect">
        <div className="w-full px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center animate-pulse-glow">
              <Package className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              StockFlow
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#features"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-105"
            >
              Fonctionnalités
            </a>
            <a
              href="#integration"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-105"
            >
              Intégration
            </a>
            <a
              href="#security"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-105"
            >
              Sécurité
            </a>
            <a
              href="#faq"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-105"
            >
              FAQ
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/login")}
              className="hover:bg-primary/10 transition-all duration-300"
            >
              Connexion
            </Button>
            <Button
              size="sm"
              onClick={() => router.push("/register")}
              className="bg-primary hover:bg-primary/90 animate-pulse-glow transition-all duration-300 hover:scale-105"
            >
              Commencer
            </Button>
          </div>
        </div>
      </nav>

      <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-b border-primary/20 w-full animate-gradient">
        <div className="w-full px-6 lg:px-8 py-3">
          <div className="flex items-center justify-center space-x-2 text-sm">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
            <span className="text-primary font-medium">
              🚀 Nouveau : Synchronisation WooCommerce en temps réel disponible
            </span>
            <ArrowRight className="h-4 w-4 text-primary animate-bounce" />
          </div>
        </div>
      </div>

      <main className="w-full relative z-10">
        {/* Hero Section */}
        <section className="py-20 md:py-32 text-center relative overflow-hidden w-full px-6 lg:px-8">
          {/* Enhanced background with WooCommerce/WordPress logos */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.08]">
            <div className="relative w-full h-full max-w-7xl mx-auto">
              {/* WooCommerce Logo - Top Left */}
              <div className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2 rotate-12 animate-float">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Woocommerce_logo.png"
                  alt="WooCommerce"
                  width={200}
                  height={200}
                  className="opacity-70 hover:opacity-90 transition-opacity duration-500"
                />
              </div>

              {/* WordPress Logo - Top Right */}
              <div
                className="absolute top-1/3 right-1/4 transform translate-x-1/2 -translate-y-1/2 -rotate-12 animate-float"
                style={{ animationDelay: "2s" }}
              >
                <img
                  src="https://download.logo.wine/logo/WordPress.com/WordPress.com-Logo.wine.png"
                  alt="WordPress"
                  width={180}
                  height={180}
                  className="opacity-70 hover:opacity-90 transition-opacity duration-500"
                />
              </div>

              {/* Large WooCommerce Logo - Center Left */}
              <div
                className="absolute top-1/2 left-1/6 transform -translate-x-1/2 -translate-y-1/2 rotate-45 animate-float"
                style={{ animationDelay: "3s" }}
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Woocommerce_logo.png"
                  alt="WooCommerce"
                  width={280}
                  height={280}
                  className="opacity-60 hover:opacity-80 transition-opacity duration-500"
                />
              </div>

              {/* Large WordPress Logo - Center Right */}
              <div
                className="absolute top-2/3 right-1/6 transform translate-x-1/2 translate-y-1/2 -rotate-45 animate-float"
                style={{ animationDelay: "4s" }}
              >
                <img
                  src="https://download.logo.wine/logo/WordPress.com/WordPress.com-Logo.wine.png"
                  alt="WordPress"
                  width={260}
                  height={260}
                  className="opacity-60 hover:opacity-80 transition-opacity duration-500"
                />
              </div>

              {/* Additional logos */}
              <div
                className="absolute bottom-1/4 left-1/3 transform -translate-x-1/2 translate-y-1/2 rotate-12 animate-float"
                style={{ animationDelay: "5s" }}
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Woocommerce_logo.png"
                  alt="WooCommerce"
                  width={150}
                  height={150}
                  className="opacity-65 hover:opacity-85 transition-opacity duration-500"
                />
              </div>

              <div
                className="absolute bottom-1/3 right-1/3 transform translate-x-1/2 translate-y-1/2 -rotate-12 animate-float"
                style={{ animationDelay: "6s" }}
              >
                <img
                  src="https://download.logo.wine/logo/WordPress.com/WordPress.com-Logo.wine.png"
                  alt="WordPress"
                  width={160}
                  height={160}
                  className="opacity-65 hover:opacity-85 transition-opacity duration-500"
                />
              </div>
            </div>
          </div>

          <div className="relative z-10 max-w-6xl mx-auto">
            <div className="inline-flex items-center space-x-2 glass-effect text-primary px-6 py-3 rounded-full text-sm font-medium mb-8 border border-primary/20 hover:scale-105 transition-all duration-300">
              <Sparkles className="h-4 w-4 animate-pulse" />
              <span>Solution SaaS #1 pour la gestion de stock</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance mb-6 leading-tight">
              Gérez vos stocks WooCommerce{" "}
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-gradient">
                sans stress
              </span>{" "}
              🚀
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-4xl mx-auto mb-12 leading-relaxed">
              Une seule plateforme pour synchroniser vos produits, suivre vos commandes et automatiser vos alertes de
              stock.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Button
                size="lg"
                className="h-16 px-10 text-lg font-semibold bg-primary hover:bg-primary/90 shadow-2xl hover:shadow-primary/25 transition-all duration-300 hover:scale-105 group animate-pulse-glow"
                onClick={() => router.push("/register")}
              >
                Essayer gratuitement
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-16 px-10 text-lg font-semibold border-2 border-primary/30 glass-effect hover:bg-primary/10 transition-all duration-300 hover:scale-105 bg-transparent"
              >
                <Eye className="mr-2 h-5 w-5" />
                Demander une démo
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2 glass-effect px-4 py-3 rounded-full border border-border/30 hover:scale-105 transition-all duration-300">
                <Users className="h-4 w-4 text-primary" />
                <span>500+ entreprises nous font confiance</span>
              </div>
              <div className="flex items-center space-x-2 glass-effect px-4 py-3 rounded-full border border-border/30 hover:scale-105 transition-all duration-300">
                <Star className="h-4 w-4 text-yellow-500" />
                <span>4.9/5 étoiles</span>
              </div>
              <div className="flex items-center space-x-2 glass-effect px-4 py-3 rounded-full border border-border/30 hover:scale-105 transition-all duration-300">
                <Shield className="h-4 w-4 text-green-500" />
                <span>Sécurisé & Conforme RGPD</span>
              </div>
            </div>
          </div>
        </section>

        {/* Problem & Solution Section */}
        <section className="py-20 w-full px-6 lg:px-8 bg-gradient-to-br from-muted/30 to-transparent">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">
                Marre des stocks désynchronisés et des commandes perdues ? 😤
              </h2>
              <p className="text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                Les e-commerçants perdent du temps et de l'argent avec des outils dispersés. StockFlow centralise tout
                en une seule plateforme intelligente.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <Card className="glass-effect border-red-500/20 bg-red-500/5">
                <CardHeader>
                  <CardTitle className="text-red-500 flex items-center gap-2">
                    <AlertTriangle className="h-6 w-6" />
                    Les problèmes actuels
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-muted-foreground">
                      Stocks désynchronisés entre WooCommerce et votre inventaire
                    </span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-muted-foreground">Saisie manuelle fastidieuse et source d'erreurs</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-muted-foreground">Ruptures de stock non détectées à temps</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    <span className="text-muted-foreground">Pas de vision globale sur les performances</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-green-500/20 bg-green-500/5">
                <CardHeader>
                  <CardTitle className="text-green-500 flex items-center gap-2">
                    <CheckCircle className="h-6 w-6" />
                    La solution StockFlow
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    <span className="text-muted-foreground">Synchronisation bidirectionnelle automatique</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    <span className="text-muted-foreground">Import Excel en un clic avec validation</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    <span className="text-muted-foreground">Alertes intelligentes et notifications</span>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                    <span className="text-muted-foreground">Dashboard complet avec analytics</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 w-full px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                Fonctionnalités principales
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Tous les outils dont vous avez besoin pour gérer votre stock comme un pro
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Auth sécurisée */}
              <Card className="group hover:shadow-2xl hover:shadow-primary/10 transition-all duration-500 glass-effect border-border/30 relative overflow-hidden hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <CardHeader className="relative z-10">
                  <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 animate-pulse-glow">
                    <Lock className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl mb-3">🔐 Auth sécurisée</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    Authentification JWT + Google OAuth pour une sécurité maximale et une connexion simplifiée.
                  </CardDescription>
                </CardHeader>
              </Card>

              {/* Import Excel */}
              <Card className="group hover:shadow-2xl hover:shadow-accent/10 transition-all duration-500 glass-effect border-border/30 relative overflow-hidden hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <CardHeader className="relative z-10">
                  <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 animate-pulse-glow">
                    <Upload className="h-8 w-8 text-accent" />
                  </div>
                  <CardTitle className="text-xl mb-3">📊 Import Excel</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    Upload ou lien direct vers vos fichiers Excel avec validation automatique des données.
                  </CardDescription>
                </CardHeader>
              </Card>

              {/* Gestion produits */}
              <Card className="group hover:shadow-2xl hover:shadow-chart-3/10 transition-all duration-500 glass-effect border-border/30 relative overflow-hidden hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-br from-chart-3/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <CardHeader className="relative z-10">
                  <div className="w-16 h-16 bg-chart-3/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 animate-pulse-glow">
                    <ImageIcon className="h-8 w-8 text-chart-3" />
                  </div>
                  <CardTitle className="text-xl mb-3">🛒 Gestion produits</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    Gestion complète des produits + images via Cloudinary pour des visuels optimisés.
                  </CardDescription>
                </CardHeader>
              </Card>

              {/* Gestion de stock */}
              <Card className="group hover:shadow-2xl hover:shadow-green-500/10 transition-all duration-500 glass-effect border-border/30 relative overflow-hidden hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <CardHeader className="relative z-10">
                  <div className="w-16 h-16 bg-green-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 animate-pulse-glow">
                    <Package className="h-8 w-8 text-green-500" />
                  </div>
                  <CardTitle className="text-xl mb-3">📦 Gestion de stock</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    Suivi en temps réel avec alertes automatiques pour éviter les ruptures de stock.
                  </CardDescription>
                </CardHeader>
              </Card>

              {/* Synchronisation WooCommerce */}
              <Card className="group hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 glass-effect border-border/30 relative overflow-hidden hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <CardHeader className="relative z-10">
                  <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 animate-pulse-glow">
                    <Sync className="h-8 w-8 text-purple-500" />
                  </div>
                  <CardTitle className="text-xl mb-3">🔄 Synchronisation WooCommerce</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    Synchronisation bidirectionnelle automatique entre votre stock et WooCommerce.
                  </CardDescription>
                </CardHeader>
              </Card>

              {/* Notifications */}
              <Card className="group hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 glass-effect border-border/30 relative overflow-hidden hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <CardHeader className="relative z-10">
                  <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 animate-pulse-glow">
                    <Mail className="h-8 w-8 text-blue-500" />
                  </div>
                  <CardTitle className="text-xl mb-3">📧 Notifications</CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    Notifications par email et récapitulatifs hebdomadaires pour rester informé.
                  </CardDescription>
                </CardHeader>
              </Card>

              {/* Dashboard */}
              <Card className="group hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-500 glass-effect border-border/30 relative overflow-hidden hover:scale-105 md:col-span-2 lg:col-span-3">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <CardHeader className="relative z-10">
                  <div className="w-16 h-16 bg-orange-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 animate-pulse-glow mx-auto">
                    <BarChart3 className="h-8 w-8 text-orange-500" />
                  </div>
                  <CardTitle className="text-xl mb-3 text-center">📈 Dashboard de statistiques</CardTitle>
                  <CardDescription className="text-base leading-relaxed text-center max-w-2xl mx-auto">
                    Tableau de bord complet avec KPIs, graphiques de performance et analytics avancés pour piloter votre
                    business.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* WooCommerce Integration Section */}
        <section id="integration" className="py-20 w-full px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                Intégration WooCommerce
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Connexion simple et sécurisée avec votre boutique WooCommerce
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <Card className="glass-effect border-border/30 hover:scale-105 transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                        <Key className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Connexion simple</h3>
                        <p className="text-sm text-muted-foreground">Via API Key/Secret</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Connectez votre boutique WooCommerce en quelques clics avec vos clés API. Configuration sécurisée
                      en moins de 2 minutes.
                    </p>
                  </CardContent>
                </Card>

                <Card className="glass-effect border-border/30 hover:scale-105 transition-all duration-300">
                  <CardContent className="p-8">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                        <Sync className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">Synchronisation bidirectionnelle</h3>
                        <p className="text-sm text-muted-foreground">Temps réel</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      Vos produits et commandes se mettent à jour automatiquement, dans les deux sens. Aucune
                      intervention manuelle nécessaire.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="relative">
                <Card className="glass-effect border-border/30 p-8 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent"></div>
                  <div className="relative z-10">
                    <div className="text-center mb-8">
                      <div className="w-20 h-20 bg-primary/20 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
                        <ShoppingCart className="h-10 w-10 text-primary" />
                      </div>
                      <h3 className="text-2xl font-bold mb-2">Configuration en 3 étapes</h3>
                    </div>

                    <div className="space-y-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                          1
                        </div>
                        <div>
                          <h4 className="font-semibold">Générez vos clés API</h4>
                          <p className="text-sm text-muted-foreground">Dans votre admin WooCommerce</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-4">
                        <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold text-sm">
                          2
                        </div>
                        <div>
                          <h4 className="font-semibold">Collez-les dans StockFlow</h4>
                          <p className="text-sm text-muted-foreground">Configuration sécurisée</p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-4">
                        <div className="w-8 h-8 bg-chart-3 rounded-full flex items-center justify-center text-chart-3-foreground font-bold text-sm">
                          3
                        </div>
                        <div>
                          <h4 className="font-semibold">C'est parti !</h4>
                          <p className="text-sm text-muted-foreground">Synchronisation automatique</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Security & Reliability Section */}
        <section id="security" className="py-20 w-full px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                Sécurité & Fiabilité
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Vos données sont protégées par les plus hauts standards de sécurité
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="glass-effect border-border/30 hover:scale-105 transition-all duration-300 text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-green-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
                    <Shield className="h-8 w-8 text-green-500" />
                  </div>
                  <h3 className="font-semibold text-lg mb-4">Données protégées</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center justify-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Chiffrement JWT</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Hachage bcrypt</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Rate-limiting</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-border/30 hover:scale-105 transition-all duration-300 text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
                    <Server className="h-8 w-8 text-blue-500" />
                  </div>
                  <h3 className="font-semibold text-lg mb-4">Hébergement cloud</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center justify-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>PostgreSQL sécurisé</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Docker containerisé</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Sauvegarde automatique</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="glass-effect border-border/30 hover:scale-105 transition-all duration-300 text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-pulse-glow">
                    <Monitor className="h-8 w-8 text-purple-500" />
                  </div>
                  <h3 className="font-semibold text-lg mb-4">Monitoring avancé</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center justify-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Logs Winston</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Monitoring Sentry</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span>Alertes temps réel</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-16 text-center">
              <Card className="glass-effect border-border/30 inline-block">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                      <Shield className="h-6 w-6 text-green-500" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-lg">Conformité RGPD</h3>
                      <p className="text-sm text-muted-foreground">Respect total de la réglementation européenne</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Screenshots/Demo Section */}
        <section className="py-20 w-full px-6 lg:px-8 bg-gradient-to-br from-muted/30 to-transparent">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                Découvrez StockFlow en action
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Interface intuitive et puissante pour gérer votre stock efficacement
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <Card className="glass-effect border-border/30 hover:scale-105 transition-all duration-300 overflow-hidden">
                <div className="h-64 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="h-16 w-16 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-semibold">Dashboard Analytics</h3>
                    <p className="text-sm text-muted-foreground">Vue d'ensemble de vos performances</p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2">Tableau de bord complet</h4>
                  <p className="text-sm text-muted-foreground">
                    Visualisez vos KPIs, suivez vos ventes et analysez vos performances en temps réel.
                  </p>
                </CardContent>
              </Card>

              <Card className="glass-effect border-border/30 hover:scale-105 transition-all duration-300 overflow-hidden">
                <div className="h-64 bg-gradient-to-br from-accent/20 to-chart-3/20 flex items-center justify-center">
                  <div className="text-center">
                    <Sync className="h-16 w-16 text-accent mx-auto mb-4" />
                    <h3 className="text-xl font-semibold">Synchronisation</h3>
                    <p className="text-sm text-muted-foreground">Sync automatique avec WooCommerce</p>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-2">Synchronisation en temps réel</h4>
                  <p className="text-sm text-muted-foreground">
                    Vos produits se synchronisent automatiquement entre StockFlow et votre boutique.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="mt-12 text-center">
              <Button
                size="lg"
                variant="outline"
                className="h-16 px-10 text-lg font-semibold border-2 border-primary/30 glass-effect hover:bg-primary/10 transition-all duration-300 hover:scale-105 bg-transparent"
              >
                <Eye className="mr-2 h-5 w-5" />
                Voir la démo complète
              </Button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 w-full px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Card className="glass-effect border-border/30 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5"></div>
              <CardContent className="relative z-10 p-16">
                <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                    Des résultats qui parlent d'eux-mêmes
                  </h2>
                  <p className="text-xl text-muted-foreground leading-relaxed">
                    Nos clients économisent du temps et augmentent leurs ventes
                  </p>
                </div>

                <div className="grid md:grid-cols-4 gap-12 text-center">
                  <div className="space-y-4 group hover:scale-110 transition-all duration-300">
                    <div className="text-5xl md:text-6xl font-bold text-primary animate-pulse-glow">85%</div>
                    <div className="text-sm text-muted-foreground font-medium">Réduction des erreurs de stock</div>
                    <TrendingUp className="h-6 w-6 text-primary mx-auto opacity-60 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="space-y-4 group hover:scale-110 transition-all duration-300">
                    <div className="text-5xl md:text-6xl font-bold text-accent animate-pulse-glow">3h</div>
                    <div className="text-sm text-muted-foreground font-medium">Économisées par jour</div>
                    <Clock className="h-6 w-6 text-accent mx-auto opacity-60 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="space-y-4 group hover:scale-110 transition-all duration-300">
                    <div className="text-5xl md:text-6xl font-bold text-chart-3 animate-pulse-glow">+40%</div>
                    <div className="text-sm text-muted-foreground font-medium">Augmentation des ventes</div>
                    <Target className="h-6 w-6 text-chart-3 mx-auto opacity-60 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="space-y-4 group hover:scale-110 transition-all duration-300">
                    <div className="text-5xl md:text-6xl font-bold text-green-500 animate-pulse-glow">99.9%</div>
                    <div className="text-sm text-muted-foreground font-medium">Disponibilité garantie</div>
                    <Shield className="h-6 w-6 text-green-500 mx-auto opacity-60 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-20 w-full px-6 lg:px-8 bg-gradient-to-br from-muted/30 to-transparent">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                Questions fréquentes
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Tout ce que vous devez savoir sur StockFlow
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  question: "Comment connecter mon WooCommerce ?",
                  answer:
                    "C'est très simple ! Générez vos clés API dans votre admin WooCommerce (WooCommerce > Paramètres > Avancé > Clés REST API), puis collez-les dans StockFlow. La synchronisation se fait automatiquement en quelques secondes.",
                },
                {
                  question: "Mes données sont-elles sécurisées ?",
                  answer:
                    "Absolument ! Nous utilisons un chiffrement JWT, un hachage bcrypt pour les mots de passe, du rate-limiting contre les attaques, et un hébergement cloud sécurisé avec PostgreSQL. Nous sommes également conformes RGPD.",
                },
                {
                  question: "Puis-je importer un fichier Excel existant ?",
                  answer:
                    "Oui ! StockFlow supporte l'import Excel avec validation automatique des données. Vous pouvez uploader votre fichier ou fournir un lien direct. Le système détecte et corrige automatiquement les erreurs courantes.",
                },
                {
                  question: "La synchronisation fonctionne-t-elle dans les deux sens ?",
                  answer:
                    "Parfaitement ! La synchronisation est bidirectionnelle : les modifications dans StockFlow se répercutent sur WooCommerce et vice-versa. Vos stocks restent toujours cohérents entre les deux plateformes.",
                },
                {
                  question: "Y a-t-il une période d'essai gratuite ?",
                  answer:
                    "Oui ! Vous bénéficiez de 14 jours d'essai gratuit avec accès à toutes les fonctionnalités. Aucune carte bancaire n'est requise pour commencer. Vous pouvez upgrader quand vous êtes prêt.",
                },
              ].map((faq, index) => (
                <Card
                  key={index}
                  className="glass-effect border-border/30 hover:scale-[1.02] transition-all duration-300"
                >
                  <CardContent className="p-0">
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/20 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                          <HelpCircle className="h-4 w-4 text-primary" />
                        </div>
                        <h3 className="font-semibold text-lg">{faq.question}</h3>
                      </div>
                      {openFaq === index ? (
                        <ChevronUp className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-muted-foreground" />
                      )}
                    </button>
                    {openFaq === index && (
                      <div className="px-6 pb-6">
                        <div className="pl-12">
                          <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20 w-full px-6 lg:px-8">
          <div className="max-w-5xl mx-auto text-center">
            <Card className="glass-effect border-border/30 relative overflow-hidden hover:scale-105 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/10 animate-gradient"></div>
              <CardContent className="relative z-10 p-16">
                <div className="mb-12">
                  <h3 className="text-4xl md:text-6xl font-bold mb-6 text-balance bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                    Rejoignez StockFlow dès aujourd'hui 🚀
                  </h3>
                  <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto leading-relaxed">
                    Commencez gratuitement, upgradez quand vous êtes prêt. Transformez votre gestion de stock en
                    quelques minutes.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
                  <Button
                    size="lg"
                    className="h-16 px-10 text-lg font-semibold bg-primary hover:bg-primary/90 shadow-2xl hover:shadow-primary/25 transition-all duration-300 hover:scale-105 animate-pulse-glow"
                    onClick={() => router.push("/register")}
                  >
                    <Sparkles className="mr-2 h-5 w-5" />
                    Commencer gratuitement
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="h-16 px-10 text-lg font-semibold border-2 border-primary/30 glass-effect hover:bg-primary/10 transition-all duration-300 hover:scale-105 bg-transparent"
                  >
                    <Eye className="mr-2 h-5 w-5" />
                    Planifier une démo
                  </Button>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-8 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-2 glass-effect px-4 py-2 rounded-full border border-border/30">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Essai gratuit 14 jours</span>
                  </div>
                  <div className="flex items-center space-x-2 glass-effect px-4 py-2 rounded-full border border-border/30">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Aucune carte bancaire requise</span>
                  </div>
                  <div className="flex items-center space-x-2 glass-effect px-4 py-2 rounded-full border border-border/30">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>Support 24/7</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/40 glass-effect w-full">
        <div className="w-full px-6 lg:px-8 py-16">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-4 gap-12">
              <div className="space-y-6">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center animate-pulse-glow">
                    <Package className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <span className="font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    StockFlow
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  La solution SaaS complète pour optimiser votre gestion de stock et booster vos ventes.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-6 text-lg">Produit</h4>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="hover:text-primary transition-colors cursor-pointer">Fonctionnalités</div>
                  <div className="hover:text-primary transition-colors cursor-pointer">API</div>
                  <div className="hover:text-primary transition-colors cursor-pointer">Intégrations</div>
                  <div className="hover:text-primary transition-colors cursor-pointer">Sécurité</div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-6 text-lg">Entreprise</h4>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="hover:text-primary transition-colors cursor-pointer">À propos</div>
                  <div className="hover:text-primary transition-colors cursor-pointer">Blog</div>
                  <div className="hover:text-primary transition-colors cursor-pointer">Carrières</div>
                  <div className="hover:text-primary transition-colors cursor-pointer">Contact</div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-6 text-lg">Support</h4>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="hover:text-primary transition-colors cursor-pointer">Centre d'aide</div>
                  <div className="hover:text-primary transition-colors cursor-pointer">Documentation</div>
                  <div className="hover:text-primary transition-colors cursor-pointer">Statut</div>
                  <div className="hover:text-primary transition-colors cursor-pointer">Communauté</div>
                </div>
              </div>
            </div>

            <div className="border-t border-border/40 mt-16 pt-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
              <div className="text-sm text-muted-foreground">© 2025 StockFlow. Tous droits réservés.</div>
              <div className="flex space-x-8 text-sm text-muted-foreground">
                <div className="hover:text-primary transition-colors cursor-pointer">Confidentialité</div>
                <div className="hover:text-primary transition-colors cursor-pointer">Conditions</div>
                <div className="hover:text-primary transition-colors cursor-pointer">Cookies</div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
