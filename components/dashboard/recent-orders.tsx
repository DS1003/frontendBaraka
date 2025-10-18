"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ShoppingCart, Clock, CheckCircle, AlertCircle, XCircle } from "lucide-react"
import { formatCurrency } from '@/lib/currency'

import React, { useEffect, useState } from 'react'
import { jsonFetch } from '@/lib/api'

type RecentOrder = {
  id: string
  customer: string
  email?: string
  amount: number
  status: 'completed' | 'processing' | 'pending' | 'cancelled' | string
  time?: string
  avatar?: string
}

function useRecentOrders(limit = 5) {
  const [data, setData] = useState<RecentOrder[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    jsonFetch(`/api/orders?limit=${limit}`)
      .then((json) => {
        if (!mounted) return
        setData(Array.isArray(json) ? json : json.data || [])
      })
      .catch((err) => {
        if (!mounted) return
        setError(err.message || 'Erreur lors du chargement')
      })
      .finally(() => {
        if (!mounted) return
        setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [limit])

  return { data, loading, error }
}

const statusConfig = {
  completed: { label: "Terminée", icon: CheckCircle, color: "text-chart-3 bg-chart-3/10" },
  processing: { label: "En cours", icon: Clock, color: "text-primary bg-primary/10" },
  pending: { label: "En attente", icon: AlertCircle, color: "text-yellow-500 bg-yellow-500/10" },
  cancelled: { label: "Annulée", icon: XCircle, color: "text-destructive bg-destructive/10" },
}

import { cn } from "@/lib/utils"
export function RecentOrders() {
  const { data: recentOrders, loading, error } = useRecentOrders(5)

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-500 animate-fade-in">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <ShoppingCart className="h-5 w-5" />
          <span>Commandes récentes</span>
        </CardTitle>
        <CardDescription>Dernières commandes reçues</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {loading && <div className="text-sm text-muted-foreground">Chargement...</div>}
          {error && <div className="text-sm text-destructive">Erreur: {error}</div>}
          {!loading && !error && (!recentOrders || recentOrders.length === 0) && (
            <div className="text-sm text-muted-foreground">Aucune commande trouvée</div>
          )}
          {!loading && !error && recentOrders && recentOrders.map((order: RecentOrder, i: number) => {
            const status = statusConfig[order.status as keyof typeof statusConfig] || { label: order.status, icon: Clock, color: 'text-muted-foreground' }
            const StatusIcon = status.icon
            return (
              <div key={order.id} className={cn("flex items-center space-x-4 transition-all duration-500", `animate-fade-in delay-[${i * 100}ms]`)}>
                <Avatar className="h-10 w-10">
                  <AvatarImage src={order.avatar || "/placeholder.svg"} alt={order.customer ?? 'Client'} />
                  <AvatarFallback>{(order.customer ?? 'C').charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground truncate">{order.customer}</p>
                    <p className="text-sm font-medium text-foreground">{formatCurrency(order.amount as number)}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground truncate">{order.id}</p>
                    <p className="text-xs text-muted-foreground">{order.time}</p>
                  </div>
                </div>
                <Badge variant="secondary" className={status.color}>
                  <StatusIcon className="h-3 w-3 mr-1" />
                  {status.label}
                </Badge>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
