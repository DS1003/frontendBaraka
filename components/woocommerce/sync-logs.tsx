"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Download, Filter, CheckCircle, XCircle, AlertTriangle, Info } from "lucide-react"

interface SyncLog {
  id: string
  timestamp: string
  level: "info" | "warning" | "error" | "success"
  operation: string
  message: string
  details?: string
  entityType: "product" | "order" | "customer"
  entityId?: string
}

const mockLogs: SyncLog[] = [
  {
    id: "1",
    timestamp: "2024-01-15T14:32:15Z",
    level: "success",
    operation: "product_import",
    message: "Produit importé avec succès",
    details: 'MacBook Pro 16" (SKU: MBP-16-001)',
    entityType: "product",
    entityId: "123",
  },
  {
    id: "2",
    timestamp: "2024-01-15T14:32:10Z",
    level: "warning",
    operation: "product_import",
    message: "Stock faible détecté",
    details: "iPhone 15 Pro - Stock: 3 unités",
    entityType: "product",
    entityId: "124",
  },
  {
    id: "3",
    timestamp: "2024-01-15T14:31:45Z",
    level: "error",
    operation: "order_import",
    message: "Échec de l'import de commande",
    details: "Erreur: Client introuvable (ID: 456)",
    entityType: "order",
    entityId: "ORD-001",
  },
  {
    id: "4",
    timestamp: "2024-01-15T14:31:30Z",
    level: "info",
    operation: "sync_start",
    message: "Début de la synchronisation",
    details: "Synchronisation automatique programmée",
    entityType: "product",
  },
  {
    id: "5",
    timestamp: "2024-01-15T14:30:00Z",
    level: "success",
    operation: "connection_test",
    message: "Connexion WooCommerce établie",
    details: "API REST v3 - Boutique: monboutique.com",
    entityType: "product",
  },
]

const levelConfig = {
  info: { label: "Info", icon: Info, color: "text-blue-500 bg-blue-500/10" },
  warning: { label: "Attention", icon: AlertTriangle, color: "text-yellow-500 bg-yellow-500/10" },
  error: { label: "Erreur", icon: XCircle, color: "text-destructive bg-destructive/10" },
  success: { label: "Succès", icon: CheckCircle, color: "text-chart-3 bg-chart-3/10" },
}

export function SyncLogs() {
  const [logs, setLogs] = useState<SyncLog[]>(mockLogs)
  const [searchTerm, setSearchTerm] = useState("")
  const [levelFilter, setLevelFilter] = useState("all")
  const [operationFilter, setOperationFilter] = useState("all")

  // Filter logs
  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.entityId?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesLevel = levelFilter === "all" || log.level === levelFilter
    const matchesOperation = operationFilter === "all" || log.operation === operationFilter

    return matchesSearch && matchesLevel && matchesOperation
  })

  const operations = Array.from(new Set(logs.map((log) => log.operation)))

  const exportLogs = () => {
    // Simulate CSV export
    const csvContent = [
      "Timestamp,Level,Operation,Message,Details,Entity Type,Entity ID",
      ...filteredLogs.map((log) =>
        [
          log.timestamp,
          log.level,
          log.operation,
          `"${log.message}"`,
          `"${log.details || ""}"`,
          log.entityType,
          log.entityId || "",
        ].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `woocommerce-sync-logs-${new Date().toISOString().split("T")[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Logs de synchronisation</CardTitle>
            <CardDescription>Historique détaillé des opérations de synchronisation</CardDescription>
          </div>
          <Button onClick={exportLogs} variant="outline" className="bg-transparent border-border/50">
            <Download className="h-4 w-4 mr-2" />
            Exporter CSV
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher dans les logs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-input border-border/50"
            />
          </div>
          <Select value={levelFilter} onValueChange={setLevelFilter}>
            <SelectTrigger className="w-full sm:w-48 bg-input border-border/50">
              <SelectValue placeholder="Niveau" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les niveaux</SelectItem>
              <SelectItem value="info">Info</SelectItem>
              <SelectItem value="warning">Attention</SelectItem>
              <SelectItem value="error">Erreur</SelectItem>
              <SelectItem value="success">Succès</SelectItem>
            </SelectContent>
          </Select>
          <Select value={operationFilter} onValueChange={setOperationFilter}>
            <SelectTrigger className="w-full sm:w-48 bg-input border-border/50">
              <SelectValue placeholder="Opération" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les opérations</SelectItem>
              {operations.map((operation) => (
                <SelectItem key={operation} value={operation}>
                  {operation.replace("_", " ")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Logs Table */}
        <div className="rounded-lg border border-border/50 bg-card/30">
          <Table>
            <TableHeader>
              <TableRow className="border-border/50">
                <TableHead>Heure</TableHead>
                <TableHead>Niveau</TableHead>
                <TableHead>Opération</TableHead>
                <TableHead>Message</TableHead>
                <TableHead>Détails</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map((log) => {
                const level = levelConfig[log.level]
                const LevelIcon = level.icon

                return (
                  <TableRow key={log.id} className="border-border/50">
                    <TableCell className="font-mono text-sm">
                      {new Date(log.timestamp).toLocaleTimeString("fr-FR")}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={level.color}>
                        <LevelIcon className="h-3 w-3 mr-1" />
                        {level.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-medium">{log.operation.replace("_", " ")}</TableCell>
                    <TableCell>{log.message}</TableCell>
                    <TableCell className="text-muted-foreground max-w-xs truncate">{log.details || "-"}</TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>

        {filteredLogs.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Filter className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p>Aucun log trouvé avec les filtres actuels</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
