"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Download, FileText, Settings } from "lucide-react"

interface ExportConfig {
  entity: "products" | "orders" | "customers" | "users"
  format: "csv" | "xlsx"
  fields: string[]
  dateRange: "all" | "last_week" | "last_month" | "last_year" | "custom"
  filters: Record<string, any>
}

const entityFields = {
  products: [
    { id: "name", label: "Nom du produit", selected: true },
    { id: "sku", label: "SKU", selected: true },
    { id: "price", label: "Prix", selected: true },
    { id: "stock", label: "Stock", selected: true },
    { id: "category", label: "Catégorie", selected: true },
    { id: "status", label: "Statut", selected: false },
    { id: "description", label: "Description", selected: false },
    { id: "weight", label: "Poids", selected: false },
    { id: "created_at", label: "Date de création", selected: false },
    { id: "updated_at", label: "Dernière modification", selected: false },
  ],
  orders: [
    { id: "order_number", label: "Numéro de commande", selected: true },
    { id: "customer_name", label: "Nom du client", selected: true },
    { id: "customer_email", label: "Email du client", selected: true },
    { id: "total", label: "Total", selected: true },
    { id: "status", label: "Statut", selected: true },
    { id: "payment_status", label: "Statut paiement", selected: true },
    { id: "items", label: "Articles", selected: false },
    { id: "shipping_address", label: "Adresse de livraison", selected: false },
    { id: "created_at", label: "Date de création", selected: true },
    { id: "updated_at", label: "Dernière modification", selected: false },
  ],
  customers: [
    { id: "name", label: "Nom", selected: true },
    { id: "email", label: "Email", selected: true },
    { id: "phone", label: "Téléphone", selected: false },
    { id: "orders_count", label: "Nombre de commandes", selected: true },
    { id: "total_spent", label: "Total dépensé", selected: true },
    { id: "last_order", label: "Dernière commande", selected: false },
    { id: "created_at", label: "Date d'inscription", selected: true },
  ],
  users: [
    { id: "name", label: "Nom", selected: true },
    { id: "email", label: "Email", selected: true },
    { id: "role", label: "Rôle", selected: true },
    { id: "status", label: "Statut", selected: true },
    { id: "last_login", label: "Dernière connexion", selected: false },
    { id: "created_at", label: "Date de création", selected: true },
  ],
}

export function CsvExport() {
  const [config, setConfig] = useState<ExportConfig>({
    entity: "products",
    format: "csv",
    fields: entityFields.products.filter((f) => f.selected).map((f) => f.id),
    dateRange: "all",
    filters: {},
  })

  const [isExporting, setIsExporting] = useState(false)
  const { toast } = useToast()

  const handleFieldToggle = (fieldId: string, checked: boolean) => {
    setConfig((prev) => ({
      ...prev,
      fields: checked ? [...prev.fields, fieldId] : prev.fields.filter((f) => f !== fieldId),
    }))
  }

  const handleEntityChange = (entity: string) => {
    const newEntity = entity as keyof typeof entityFields
    setConfig((prev) => ({
      ...prev,
      entity: newEntity,
      fields: entityFields[newEntity].filter((f) => f.selected).map((f) => f.id),
    }))
  }

  const handleExport = async () => {
    setIsExporting(true)

    try {
      // Simulate export process
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Generate mock CSV content
      const headers = config.fields.join(",")
      const mockData = Array.from({ length: 100 }, (_, i) => {
        return config.fields
          .map((field) => {
            switch (field) {
              case "name":
                return `"Produit ${i + 1}"`
              case "sku":
                return `"SKU-${String(i + 1).padStart(3, "0")}"`
              case "price":
                return (Math.random() * 1000 + 10).toFixed(2)
              case "stock":
                return Math.floor(Math.random() * 100)
              case "category":
                return `"Catégorie ${Math.floor(Math.random() * 5) + 1}"`
              default:
                return `"Valeur ${i + 1}"`
            }
          })
          .join(",")
      })

      const csvContent = [headers, ...mockData].join("\n")
      const blob = new Blob([csvContent], { type: "text/csv" })
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `${config.entity}-export-${new Date().toISOString().split("T")[0]}.${config.format}`
      a.click()
      window.URL.revokeObjectURL(url)

      toast({
        title: "Export terminé",
        description: `Le fichier ${config.format.toUpperCase()} a été téléchargé avec succès.`,
      })
    } catch (error) {
      toast({
        title: "Erreur d'export",
        description: "Une erreur est survenue lors de l'export.",
        variant: "destructive",
      })
    } finally {
      setIsExporting(false)
    }
  }

  const currentFields = entityFields[config.entity]
  const selectedCount = config.fields.length
  const totalCount = currentFields.length

  return (
    <div className="space-y-6">
      {/* Export Configuration */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5" />
            <span>Configuration de l'export</span>
          </CardTitle>
          <CardDescription>Configurez les paramètres d'export de vos données</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Type de données</Label>
              <Select value={config.entity} onValueChange={handleEntityChange}>
                <SelectTrigger className="bg-input border-border/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="products">Produits</SelectItem>
                  <SelectItem value="orders">Commandes</SelectItem>
                  <SelectItem value="customers">Clients</SelectItem>
                  <SelectItem value="users">Utilisateurs</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Format de fichier</Label>
              <Select
                value={config.format}
                onValueChange={(value) => setConfig((prev) => ({ ...prev, format: value as any }))}
              >
                <SelectTrigger className="bg-input border-border/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="csv">CSV</SelectItem>
                  <SelectItem value="xlsx">Excel (XLSX)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Période</Label>
            <Select
              value={config.dateRange}
              onValueChange={(value) => setConfig((prev) => ({ ...prev, dateRange: value as any }))}
            >
              <SelectTrigger className="bg-input border-border/50">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes les données</SelectItem>
                <SelectItem value="last_week">7 derniers jours</SelectItem>
                <SelectItem value="last_month">30 derniers jours</SelectItem>
                <SelectItem value="last_year">12 derniers mois</SelectItem>
                <SelectItem value="custom">Période personnalisée</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Field Selection */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5" />
                <span>Champs à exporter</span>
              </CardTitle>
              <CardDescription>Sélectionnez les champs à inclure dans l'export</CardDescription>
            </div>
            <Badge variant="secondary" className="text-primary bg-primary/10">
              {selectedCount} / {totalCount} sélectionnés
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {currentFields.map((field) => (
              <div key={field.id} className="flex items-center space-x-2">
                <Checkbox
                  id={field.id}
                  checked={config.fields.includes(field.id)}
                  onCheckedChange={(checked) => handleFieldToggle(field.id, checked as boolean)}
                />
                <Label
                  htmlFor={field.id}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {field.label}
                </Label>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center mt-6 pt-4 border-t border-border/50">
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  const allFields = currentFields.map((f) => f.id)
                  setConfig((prev) => ({ ...prev, fields: allFields }))
                }}
                className="bg-transparent border-border/50"
              >
                Tout sélectionner
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setConfig((prev) => ({ ...prev, fields: [] }))}
                className="bg-transparent border-border/50"
              >
                Tout désélectionner
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Export Summary & Action */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Download className="h-5 w-5" />
            <span>Résumé de l'export</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Type de données</p>
                <p className="text-foreground capitalize">{config.entity}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Format</p>
                <p className="text-foreground uppercase">{config.format}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Champs sélectionnés</p>
                <p className="text-foreground">{selectedCount} champs</p>
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Période</p>
                <p className="text-foreground">
                  {config.dateRange === "all"
                    ? "Toutes les données"
                    : config.dateRange === "last_week"
                      ? "7 derniers jours"
                      : config.dateRange === "last_month"
                        ? "30 derniers jours"
                        : "12 derniers mois"}
                </p>
              </div>
            </div>

            <div className="flex justify-end">
              <Button
                onClick={handleExport}
                disabled={isExporting || selectedCount === 0}
                className="bg-primary hover:bg-primary/90"
              >
                {isExporting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
                    Export en cours...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 mr-2" />
                    Exporter les données
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
