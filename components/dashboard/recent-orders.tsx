"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ShoppingCart, Clock, CheckCircle, AlertCircle, XCircle } from "lucide-react"

const recentOrders = [
  {
    id: "ORD-001",
    customer: "Marie Dubois",
    email: "marie@example.com",
    amount: "€1,299.00",
    status: "completed",
    time: "Il y a 2 min",
    avatar: "/woman-avatar.png",
  },
  {
    id: "ORD-002",
    customer: "Jean Martin",
    email: "jean@example.com",
    amount: "€899.00",
    status: "processing",
    time: "Il y a 15 min",
    avatar: "/man-avatar.png",
  },
  {
    id: "ORD-003",
    customer: "Sophie Laurent",
    email: "sophie@example.com",
    amount: "€2,199.00",
    status: "pending",
    time: "Il y a 1h",
    avatar: "/woman-avatar-2.png",
  },
  {
    id: "ORD-004",
    customer: "Pierre Durand",
    email: "pierre@example.com",
    amount: "€599.00",
    status: "cancelled",
    time: "Il y a 2h",
    avatar: "/man-avatar-2.png",
  },
  {
    id: "ORD-005",
    customer: "Emma Moreau",
    email: "emma@example.com",
    amount: "€1,599.00",
    status: "completed",
    time: "Il y a 3h",
    avatar: "/woman-avatar-3.png",
  },
]

const statusConfig = {
  completed: { label: "Terminée", icon: CheckCircle, color: "text-chart-3 bg-chart-3/10" },
  processing: { label: "En cours", icon: Clock, color: "text-primary bg-primary/10" },
  pending: { label: "En attente", icon: AlertCircle, color: "text-yellow-500 bg-yellow-500/10" },
  cancelled: { label: "Annulée", icon: XCircle, color: "text-destructive bg-destructive/10" },
}

import { cn } from "@/lib/utils"
export function RecentOrders() {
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
          {recentOrders.map((order, i) => {
            const status = statusConfig[order.status as keyof typeof statusConfig]
            const StatusIcon = status.icon
            return (
              <div key={order.id} className={cn("flex items-center space-x-4 transition-all duration-500", `animate-fade-in delay-[${i * 100}ms]`)}>
                <Avatar className="h-10 w-10">
                  <AvatarImage src={order.avatar || "/placeholder.svg"} alt={order.customer} />
                  <AvatarFallback>{order.customer.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground truncate">{order.customer}</p>
                    <p className="text-sm font-medium text-foreground">{order.amount}</p>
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
