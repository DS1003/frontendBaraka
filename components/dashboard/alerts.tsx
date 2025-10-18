"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Package, TrendingDown, X } from "lucide-react"


import { useEffect, useState } from "react"
import { jsonFetch } from '@/lib/api'

function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function Alerts() {
  const [alerts, setAlerts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  // Polling toutes les 10s
  useEffect(() => {
    let active = true
    const fetchAlerts = () => {
      setLoading(true)
      jsonFetch("/api/notifications")
        .then((data) => {
          if (active) setAlerts(Array.isArray(data) ? data : (data?.data || []))
          setLoading(false)
        })
        .catch(() => setLoading(false))
    }
    fetchAlerts()
    const interval = setInterval(fetchAlerts, 10000)
    return () => {
      active = false
      clearInterval(interval)
    }
  }, [])

  const severityConfig = {
    error: { color: "text-destructive bg-destructive/10", icon: AlertTriangle },
    warning: { color: "text-yellow-500 bg-yellow-500/10", icon: Package },
    info: { color: "text-primary bg-primary/10", icon: TrendingDown },
  }

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-500 animate-fade-in">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <AlertTriangle className="h-5 w-5" />
          <span>Alertes</span>
        </CardTitle>
        <CardDescription>Notifications importantes nécessitant votre attention</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {loading ? (
            <div className="text-center py-8 animate-pulse text-muted-foreground">Chargement des notifications...</div>
          ) : alerts.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">Aucune alerte pour le moment</div>
          ) : (
            alerts.map((alert, i) => {
              const config = severityConfig[alert.severity as keyof typeof severityConfig] || severityConfig.info
              const Icon = config.icon
              return (
                <div
                  key={alert.id}
                  className={cn("flex items-start space-x-3 p-3 rounded-lg border border-border/50 bg-muted/20 transition-all duration-500", `animate-fade-in delay-[${i * 100}ms]`)}
                >
                  <div className={`p-1 rounded-full ${config.color}`}> <Icon className="h-4 w-4" /> </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground">{alert.title}</p>
                      <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-muted-foreground hover:text-foreground">
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{alert.message}</p>
                    <p className="text-xs text-muted-foreground mt-2">{alert.time}</p>
                  </div>
                </div>
              )
            })
          )}
        </div>
        <div className="mt-4 pt-4 border-t border-border/50">
          <Button variant="outline" className="w-full bg-transparent" size="sm">
            Voir toutes les alertes
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

