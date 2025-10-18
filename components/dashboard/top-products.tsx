"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TrendingUp, Package } from "lucide-react"
import { formatCurrency } from '@/lib/currency'

import React, { useEffect, useState } from 'react'
import { jsonFetch } from '@/lib/api'

type TopProduct = {
  id: number | string
  name: string
  sales: number
  revenue: number
  change?: number
  image?: string
}

// Fetch dynamic top products from the backend
function useTopProducts() {
  const [data, setData] = useState<TopProduct[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    jsonFetch('/api/dashboard/top-products')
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
  }, [])

  return { data, loading, error }
}

import { cn } from "@/lib/utils"
export function TopProducts() {
  const { data: topProducts, loading, error } = useTopProducts()

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-500 animate-fade-in">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Package className="h-5 w-5" />
          <span>Top Produits</span>
        </CardTitle>
        <CardDescription>Produits les plus vendus ce mois-ci</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {loading && <div className="text-sm text-muted-foreground">Chargement...</div>}
          {error && <div className="text-sm text-destructive">Erreur: {error}</div>}
          {!loading && !error && (!topProducts || topProducts.length === 0) && (
            <div className="text-sm text-muted-foreground">Aucun produit trouvé</div>
          )}
          {!loading && !error && topProducts && topProducts.map((product: TopProduct, index: number) => (
            <div key={product.id} className={cn("flex items-center space-x-4 transition-all duration-500", `animate-fade-in delay-[${index * 100}ms]`)}>
              <div className="flex items-center space-x-3 flex-1">
                <div className="text-sm font-medium text-muted-foreground w-4">#{index + 1}</div>
                <Avatar className="h-10 w-10">
                  <AvatarImage src={product.image || "/placeholder.svg"} alt={product.name} />
                  <AvatarFallback>
                    <Package className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{product.sales} ventes</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-foreground">{formatCurrency(product.revenue as number)}</p>
                <Badge variant="secondary" className="text-chart-3 bg-chart-3/10">
                  <TrendingUp className="h-3 w-3 mr-1" />+{product.change}%
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
