"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"
import { Zap, CheckCircle, XCircle, AlertTriangle, Eye, EyeOff, TestTube, Save } from "lucide-react"

interface WooCommerceConfig {
  storeUrl: string
  consumerKey: string
  consumerSecret: string
  isConnected: boolean
  lastSync: string | null
  autoSync: boolean
  syncInterval: number
}

export function ConnectionSetup() {
  const [config, setConfig] = useState<WooCommerceConfig>({
    storeUrl: "https://monboutique.com",
    consumerKey: "ck_1234567890abcdef",
    consumerSecret: "cs_abcdef1234567890",
    isConnected: true,
    lastSync: "2024-01-15T14:30:00Z",
    autoSync: true,
    syncInterval: 15,
  })

  const [showSecret, setShowSecret] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isTesting, setIsTesting] = useState(false)
  const { toast } = useToast()

  const handleSave = async () => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      toast({
        title: "Configuration sauvegardée",
        description: "Les paramètres WooCommerce ont été mis à jour.",
      })
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de sauvegarder la configuration.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleTestConnection = async () => {
    setIsTesting(true)
    try {
      // Simulate API test
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setConfig((prev) => ({ ...prev, isConnected: true }))
      toast({
        title: "Connexion réussie",
        description: "La connexion à WooCommerce fonctionne correctement.",
      })
    } catch (error) {
      setConfig((prev) => ({ ...prev, isConnected: false }))
      toast({
        title: "Échec de la connexion",
        description: "Vérifiez vos paramètres de connexion.",
        variant: "destructive",
      })
    } finally {
      setIsTesting(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Connection Status */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5" />
                <span>Statut de la connexion</span>
              </CardTitle>
              <CardDescription>État actuel de votre intégration WooCommerce</CardDescription>
            </div>
            <Badge
              variant="secondary"
              className={config.isConnected ? "text-chart-3 bg-chart-3/10" : "text-destructive bg-destructive/10"}
            >
              {config.isConnected ? (
                <>
                  <CheckCircle className="h-3 w-3 mr-1" />
                  Connecté
                </>
              ) : (
                <>
                  <XCircle className="h-3 w-3 mr-1" />
                  Déconnecté
                </>
              )}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-muted-foreground">URL de la boutique</p>
              <p className="text-foreground">{config.storeUrl}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Dernière synchronisation</p>
              <p className="text-foreground">
                {config.lastSync
                  ? new Date(config.lastSync).toLocaleDateString("fr-FR") +
                    " à " +
                    new Date(config.lastSync).toLocaleTimeString("fr-FR")
                  : "Jamais"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Configuration */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Configuration de l'API</CardTitle>
          <CardDescription>Paramètres de connexion à votre boutique WooCommerce</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="storeUrl">URL de la boutique *</Label>
            <Input
              id="storeUrl"
              value={config.storeUrl}
              onChange={(e) => setConfig((prev) => ({ ...prev, storeUrl: e.target.value }))}
              placeholder="https://monboutique.com"
              className="bg-input border-border/50"
            />
            <p className="text-xs text-muted-foreground">
              L'URL complète de votre boutique WooCommerce (avec https://)
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="consumerKey">Clé consommateur *</Label>
            <Input
              id="consumerKey"
              value={config.consumerKey}
              onChange={(e) => setConfig((prev) => ({ ...prev, consumerKey: e.target.value }))}
              placeholder="ck_1234567890abcdef"
              className="bg-input border-border/50 font-mono"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="consumerSecret">Secret consommateur *</Label>
            <div className="relative">
              <Input
                id="consumerSecret"
                type={showSecret ? "text" : "password"}
                value={config.consumerSecret}
                onChange={(e) => setConfig((prev) => ({ ...prev, consumerSecret: e.target.value }))}
                placeholder="cs_abcdef1234567890"
                className="bg-input border-border/50 font-mono pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                onClick={() => setShowSecret(!showSecret)}
              >
                {showSecret ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          <div className="flex items-center space-x-2 p-4 bg-muted/20 rounded-lg">
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
            <div className="text-sm">
              <p className="font-medium">Comment obtenir vos clés API ?</p>
              <p className="text-muted-foreground">
                Allez dans WooCommerce → Paramètres → Avancé → API REST → Ajouter une clé
              </p>
            </div>
          </div>

          <div className="flex space-x-2">
            <Button
              onClick={handleTestConnection}
              disabled={isTesting}
              variant="outline"
              className="bg-transparent border-border/50"
            >
              {isTesting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary mr-2"></div>
                  Test en cours...
                </>
              ) : (
                <>
                  <TestTube className="h-4 w-4 mr-2" />
                  Tester la connexion
                </>
              )}
            </Button>
            <Button onClick={handleSave} disabled={isLoading} className="bg-primary hover:bg-primary/90">
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
                  Sauvegarde...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Sauvegarder
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Sync Settings */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Paramètres de synchronisation</CardTitle>
          <CardDescription>Configurez la synchronisation automatique des données</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Synchronisation automatique</p>
              <p className="text-sm text-muted-foreground">Synchronise automatiquement les produits et commandes</p>
            </div>
            <Switch
              checked={config.autoSync}
              onCheckedChange={(checked) => setConfig((prev) => ({ ...prev, autoSync: checked }))}
            />
          </div>

          {config.autoSync && (
            <div className="space-y-2">
              <Label htmlFor="syncInterval">Intervalle de synchronisation (minutes)</Label>
              <Input
                id="syncInterval"
                type="number"
                min="5"
                max="1440"
                value={config.syncInterval}
                onChange={(e) => setConfig((prev) => ({ ...prev, syncInterval: Number.parseInt(e.target.value) }))}
                className="bg-input border-border/50 w-32"
              />
              <p className="text-xs text-muted-foreground">Entre 5 minutes et 24 heures</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
