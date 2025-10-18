"use client"


import type React from "react"
import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Package, ShoppingCart, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { formatCurrency } from '@/lib/currency'
import { jsonFetch } from '@/lib/api'

function StatCard({ title, value, change, changeLabel, icon: Icon, trend, loading }: {
  title: string
  value: string
  change: number
  changeLabel: string
  icon: React.ElementType
  trend: "up" | "down"
  loading?: boolean
}) {
  return (
    <Card className={cn("border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-500 animate-fade-in", loading && "opacity-50 blur-sm")}> 
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground">{loading ? <span className="animate-pulse">...</span> : value}</div>
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Badge
            variant="secondary"
            className={cn(
              "flex items-center space-x-1",
              trend === "up" ? "text-chart-3 bg-chart-3/10" : "text-destructive bg-destructive/10",
            )}
          >
            {trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            <span>{loading ? <span className="animate-pulse">...</span> : Math.abs(change)}%</span>
          </Badge>
          <span>{changeLabel}</span>
        </div>
      </CardContent>
    </Card>
  )
}

export function StatsCards() {
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    jsonFetch("/api/dashboard/stats")
      .then((data) => {
        setStats(data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  // Calcul des variations (mock pour l’exemple, à remplacer par backend)
  const cards = [
    {
      title: "Chiffre d'affaires",
  value: stats ? formatCurrency(Number(stats.totalRevenue)) : "...",
      change: 12.5,
      changeLabel: "vs mois dernier",
      icon: TrendingUp,
      trend: "up" as const,
      loading,
    },
    {
      title: "Commandes",
      value: stats ? stats.totalOrders : "...",
      change: 8.2,
      changeLabel: "vs mois dernier",
      icon: ShoppingCart,
      trend: "up" as const,
      loading,
    },
    {
      title: "Produits",
      value: stats ? stats.totalProducts : "...",
      change: -2.1,
      changeLabel: "vs mois dernier",
      icon: Package,
      trend: "down" as const,
      loading,
    },
    {
      title: "Utilisateurs",
      value: stats ? stats.totalUsers : "...",
      change: 15.3,
      changeLabel: "vs mois dernier",
      icon: Users,
      trend: "up" as const,
      loading,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  )
}
