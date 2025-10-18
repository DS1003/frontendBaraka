"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Clock, Zap } from "lucide-react"
import { formatCurrency } from '@/lib/currency'
import { jsonFetch } from '@/lib/api'

export function QuickPanel() {
  const [loading, setLoading] = useState(true)
  const [activities, setActivities] = useState<any[]>([])
  const [totalRevenue, setTotalRevenue] = useState<number | null>(null)

  useEffect(() => {
    setLoading(true)
    // Petit polling initial pour récupérer l'activité récente (remplacer par /api/activity si dispo)
    jsonFetch("/api/dashboard/stats")
      .then((data) => {
        // Mapper quelques éléments utilisables pour le quick panel
        const acts = [
          { id: 1, text: `Nouvelles commandes: ${data.totalOrders ?? 0}`, time: "il y a 5 min" },
          { id: 2, text: `Produits en alerte: ${data.lowStockProducts ?? 0}`, time: "il y a 20 min" },
          { id: 3, text: `Utilisateurs inscrits: ${data.totalUsers ?? 0}`, time: "il y a 2h" },
        ]
        setActivities(acts)
        // stocke si possible le revenu total
        if (data.totalRevenue !== undefined && data.totalRevenue !== null) {
          setTotalRevenue(Number(data.totalRevenue))
        }
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  return (
    <aside className="space-y-4">
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
            Récap rapide
          </CardTitle>
          <CardDescription>Actions rapides & résumé</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
                <div>
                <p className="text-sm text-muted-foreground">CA total</p>
                <p className="text-lg font-semibold">{loading ? "..." : (totalRevenue !== null ? formatCurrency(totalRevenue) : formatCurrency(0))}</p>
              </div>
              <div className="text-right flex items-center gap-2">
                <Badge variant="secondary">Live</Badge>
                <Button variant="ghost" size="sm" onClick={() => {
                  setLoading(true)
                  jsonFetch('/api/dashboard/stats').then(d => { if (d.totalRevenue !== undefined) setTotalRevenue(Number(d.totalRevenue)); setLoading(false)}).catch(()=>setLoading(false))
                }}>Rafraîchir</Button>
              </div>
            </div>

            <div className="flex flex-col space-y-2">
              <Button variant="ghost" className="justify-start">
                <Zap className="mr-2 h-4 w-4" /> Synchroniser maintenant
              </Button>
              <Button variant="ghost" className="justify-start">
                <Clock className="mr-2 h-4 w-4" /> Historique des syncs
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Activité récente</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {loading ? (
              <div className="text-center text-muted-foreground animate-pulse">Chargement...</div>
            ) : activities.length === 0 ? (
              <div className="text-sm text-muted-foreground">Aucune activité récente</div>
            ) : (
              activities.map((a) => (
                <div key={a.id} className="flex items-center justify-between">
                  <div className="text-sm">{a.text}</div>
                  <div className="text-xs text-muted-foreground">{a.time}</div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </aside>
  )
}
