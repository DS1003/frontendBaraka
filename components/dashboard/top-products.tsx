"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TrendingUp, Package } from "lucide-react"

const topProducts = [
  {
    id: 1,
    name: 'MacBook Pro 16"',
    sales: 156,
    revenue: "€234,000",
    change: 12.5,
    image: "/silver-macbook-on-desk.png",
  },
  {
    id: 2,
    name: "iPhone 15 Pro",
    sales: 234,
    revenue: "€187,200",
    change: 8.3,
    image: "/modern-smartphone.png",
  },
  {
    id: 3,
    name: "AirPods Pro",
    sales: 189,
    revenue: "€47,250",
    change: 15.7,
    image: "/wireless-earbuds.png",
  },
  {
    id: 4,
    name: "iPad Air",
    sales: 145,
    revenue: "€87,000",
    change: 6.2,
    image: "/ipad-on-desk.png",
  },
  {
    id: 5,
    name: "Apple Watch",
    sales: 123,
    revenue: "€49,200",
    change: 9.8,
    image: "/apple-watch.jpg",
  },
]

import { cn } from "@/lib/utils"
export function TopProducts() {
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
          {topProducts.map((product, index) => (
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
                <p className="text-sm font-medium text-foreground">{product.revenue}</p>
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
