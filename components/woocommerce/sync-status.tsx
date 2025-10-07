"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/hooks/use-toast"
import { RefreshCw, Download, Upload, CheckCircle, XCircle, Clock, AlertTriangle } from "lucide-react"

interface SyncOperation {
  id: string
  type: "products" | "orders" | "customers"
  direction: "import" | "export"
  status: "running" | "completed" | "failed" | "pending"
  progress: number
  total: number
  processed: number
  startedAt: string
  completedAt?: string
  error?: string
}

const mockOperations: SyncOperation[] = [
  {
    id: "1",
    type: "products",
    direction: "import",
    status: "completed",
    progress: 100,
    total: 156,
    processed: 156,
    startedAt: "2024-01-15T14:30:00Z",
    completedAt: "2024-01-15T14:32:15Z",
  },
  {
    id: "2",
    type: "orders",
    direction: "import",
    status: "running",
    progress: 65,
    total: 234,
    processed: 152,
    startedAt: "2024-01-15T14:35:00Z",
  },
  {
    id: "3",
    type: "products",
    direction: "export",
    status: "failed",
    progress: 0,
    total: 45,
    processed: 0,
    startedAt: "2024-01-15T14:20:00Z",
    completedAt: "2024-01-15T14:20:30Z",
    error: "Erreur d'authentification API",
  },
]

const typeLabels = {
  products: "Produits",
  orders: "Commandes",
  customers: "Clients",
}

const statusConfig = {
  running: { label: "En cours", icon: Clock, color: "text-primary bg-primary/10" },
  completed: { label: "Terminé", icon: CheckCircle, color: "text-chart-3 bg-chart-3/10" },
  failed: { label: "Échoué", icon: XCircle, color: "text-destructive bg-destructive/10" },
  pending: { label: "En attente", icon: AlertTriangle, color: "text-yellow-500 bg-yellow-500/10" },
}

export function SyncStatus() {
  const [operations, setOperations] = useState<SyncOperation[]>(mockOperations)
  const [isManualSyncing, setIsManualSyncing] = useState(false)
  const { toast } = useToast()

  // Simulate real-time updates for running operations
  useEffect(() => {
    const interval = setInterval(() => {
      setOperations((prev) =>
        prev.map((op) => {
          if (op.status === "running" && op.progress < 100) {
            const newProgress = Math.min(op.progress + Math.random() * 10, 100)
            const newProcessed = Math.floor((newProgress / 100) * op.total)

            if (newProgress >= 100) {
              return {
                ...op,
                progress: 100,
                processed: op.total,
                status: "completed" as const,
                completedAt: new Date().toISOString(),
              }
            }

            return {
              ...op,
              progress: newProgress,
              processed: newProcessed,
            }
          }
          return op
        }),
      )
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const handleManualSync = async () => {
    setIsManualSyncing(true)
    try {
      // Simulate manual sync
      await new Promise((resolve) => setTimeout(resolve, 2000))

      const newOperation: SyncOperation = {
        id: Date.now().toString(),
        type: "products",
        direction: "import",
        status: "running",
        progress: 0,
        total: 89,
        processed: 0,
        startedAt: new Date().toISOString(),
      }

      setOperations((prev) => [newOperation, ...prev])

      toast({
        title: "Synchronisation lancée",
        description: "La synchronisation manuelle a été démarrée.",
      })
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible de lancer la synchronisation.",
        variant: "destructive",
      })
    } finally {
      setIsManualSyncing(false)
    }
  }

  const runningOperations = operations.filter((op) => op.status === "running")
  const hasRunningOperations = runningOperations.length > 0

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Synchronisation rapide</CardTitle>
              <CardDescription>Lancez une synchronisation manuelle des données</CardDescription>
            </div>
            <Button
              onClick={handleManualSync}
              disabled={isManualSyncing || hasRunningOperations}
              className="bg-primary hover:bg-primary/90"
            >
              {isManualSyncing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
                  Synchronisation...
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Synchroniser maintenant
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <Button
              variant="outline"
              className="bg-transparent border-border/50 h-20 flex-col"
              disabled={hasRunningOperations}
            >
              <Download className="h-6 w-6 mb-2" />
              <span>Importer produits</span>
            </Button>
            <Button
              variant="outline"
              className="bg-transparent border-border/50 h-20 flex-col"
              disabled={hasRunningOperations}
            >
              <Download className="h-6 w-6 mb-2" />
              <span>Importer commandes</span>
            </Button>
            <Button
              variant="outline"
              className="bg-transparent border-border/50 h-20 flex-col"
              disabled={hasRunningOperations}
            >
              <Upload className="h-6 w-6 mb-2" />
              <span>Exporter produits</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Operations History */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Historique des synchronisations</CardTitle>
          <CardDescription>Suivi des opérations de synchronisation récentes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {operations.map((operation) => {
              const status = statusConfig[operation.status]
              const StatusIcon = status.icon
              const isRunning = operation.status === "running"

              return (
                <div
                  key={operation.id}
                  className="flex items-center space-x-4 p-4 rounded-lg border border-border/50 bg-muted/10"
                >
                  <div className={`p-2 rounded-full ${status.color}`}>
                    <StatusIcon className="h-4 w-4" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-foreground">
                        {operation.direction === "import" ? "Import" : "Export"} {typeLabels[operation.type]}
                      </p>
                      <Badge variant="secondary" className={status.color}>
                        {status.label}
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                      <span>
                        {operation.processed} / {operation.total} éléments
                      </span>
                      <span>
                        {new Date(operation.startedAt).toLocaleTimeString("fr-FR")}
                        {operation.completedAt && <> - {new Date(operation.completedAt).toLocaleTimeString("fr-FR")}</>}
                      </span>
                    </div>

                    {isRunning && <Progress value={operation.progress} className="h-2" />}

                    {operation.error && <p className="text-sm text-destructive mt-1">{operation.error}</p>}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
