"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  CheckCircle,
  Clock,
  AlertCircle,
  Truck,
  XCircle,
  User,
  MapPin,
  CreditCard,
  Package,
  Calendar,
  Edit,
  Printer,
} from "lucide-react"
import { formatCurrency } from '@/lib/currency'

interface OrderDetailsProps {
  orderId: string
}

const mockOrder = {
  id: "1",
  orderNumber: "ORD-2024-001",
  customer: {
    name: "Marie Dubois",
    email: "marie@example.com",
    phone: "+33 1 23 45 67 89",
    avatar: "/woman-avatar.png",
  },
  items: [
    {
      id: "1",
      name: 'MacBook Pro 16"',
      sku: "MBP-16-001",
      quantity: 1,
      price: 2499,
      image: "/silver-macbook-on-desk.png",
    },
    {
      id: "2",
      name: "AirPods Pro",
      sku: "APP-001",
      quantity: 1,
      price: 249,
      image: "/wireless-earbuds.png",
    },
  ],
  subtotal: 2748,
  shipping: 0,
  tax: 0,
  total: 2748,
  status: "delivered",
  paymentStatus: "paid",
  paymentMethod: "Carte bancaire",
  createdAt: "2024-01-15T10:30:00Z",
  updatedAt: "2024-01-18T14:20:00Z",
  shippingAddress: {
    name: "Marie Dubois",
    street: "123 Rue de la Paix",
    city: "Paris",
    postalCode: "75001",
    country: "France",
  },
  billingAddress: {
    name: "Marie Dubois",
    street: "123 Rue de la Paix",
    city: "Paris",
    postalCode: "75001",
    country: "France",
  },
  timeline: [
    { status: "pending", date: "2024-01-15T10:30:00Z", description: "Commande créée" },
    { status: "paid", date: "2024-01-15T10:35:00Z", description: "Paiement confirmé" },
    { status: "processing", date: "2024-01-16T09:00:00Z", description: "Commande en préparation" },
    { status: "shipped", date: "2024-01-17T14:30:00Z", description: "Commande expédiée" },
    { status: "delivered", date: "2024-01-18T14:20:00Z", description: "Commande livrée" },
  ],
}

const statusConfig = {
  pending: { label: "En attente", icon: Clock, color: "text-yellow-500 bg-yellow-500/10" },
  processing: { label: "En cours", icon: AlertCircle, color: "text-primary bg-primary/10" },
  shipped: { label: "Expédiée", icon: Truck, color: "text-blue-500 bg-blue-500/10" },
  delivered: { label: "Livrée", icon: CheckCircle, color: "text-chart-3 bg-chart-3/10" },
  cancelled: { label: "Annulée", icon: XCircle, color: "text-destructive bg-destructive/10" },
}

export function OrderDetails({ orderId }: OrderDetailsProps) {
  const order = mockOrder
  const status = statusConfig[order.status as keyof typeof statusConfig]
  const StatusIcon = status.icon

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">{order.orderNumber}</h2>
          <p className="text-muted-foreground">
            Créée le {new Date(order.createdAt).toLocaleDateString("fr-FR")} à{" "}
            {new Date(order.createdAt).toLocaleTimeString("fr-FR")}
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className={status.color}>
            <StatusIcon className="h-3 w-3 mr-1" />
            {status.label}
          </Badge>
          <Button variant="outline" size="sm" className="bg-transparent border-border/50">
            <Edit className="h-4 w-4 mr-2" />
            Modifier
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent border-border/50">
            <Printer className="h-4 w-4 mr-2" />
            Imprimer
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Order Items */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Package className="h-5 w-5" />
                <span>Articles commandés</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4 p-4 rounded-lg bg-muted/20">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={item.image || "/placeholder.svg"} alt={item.name} />
                      <AvatarFallback>
                        <Package className="h-6 w-6" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{formatCurrency(item.price)}</p>
                      <p className="text-sm text-muted-foreground">Qté: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

                <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Sous-total</span>
                  <span>{formatCurrency(order.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Livraison</span>
                  <span>{order.shipping === 0 ? "Gratuite" : formatCurrency(order.shipping)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">TVA</span>
                  <span>{formatCurrency(order.tax)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>{formatCurrency(order.total)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Historique de la commande</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.timeline.map((event, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{event.description}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(event.date).toLocaleDateString("fr-FR")} à{" "}
                        {new Date(event.date).toLocaleTimeString("fr-FR")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Customer Info */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>Client</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-3 mb-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={order.customer.avatar || "/placeholder.svg"} alt={order.customer.name} />
                  <AvatarFallback>{order.customer.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-foreground">{order.customer.name}</p>
                  <p className="text-sm text-muted-foreground">{order.customer.email}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <p className="text-muted-foreground">Téléphone: {order.customer.phone}</p>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Address */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="h-5 w-5" />
                <span>Adresse de livraison</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm space-y-1">
                <p className="font-medium">{order.shippingAddress.name}</p>
                <p>{order.shippingAddress.street}</p>
                <p>
                  {order.shippingAddress.postalCode} {order.shippingAddress.city}
                </p>
                <p>{order.shippingAddress.country}</p>
              </div>
            </CardContent>
          </Card>

          {/* Payment Info */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CreditCard className="h-5 w-5" />
                <span>Paiement</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Méthode</span>
                  <span className="text-sm">{order.paymentMethod}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Statut</span>
                  <Badge variant="secondary" className="text-chart-3 bg-chart-3/10">
                    Payée
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total</span>
                  <span className="font-medium">{formatCurrency(order.total)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
