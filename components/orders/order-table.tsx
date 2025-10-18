"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Search,
  MoreHorizontal,
  Eye,
  Edit,
  Truck,
  CheckCircle,
  Clock,
  AlertCircle,
  XCircle,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Filter,
} from "lucide-react"
import { formatCurrency } from '@/lib/currency'

interface Order {
  id: string
  orderNumber: string
  customer: {
    name: string
    email: string
    avatar?: string
  }
  items: {
    name: string
    quantity: number
    price: number
  }[]
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  paymentStatus: "pending" | "paid" | "failed" | "refunded"
  createdAt: string
  updatedAt: string
  shippingAddress: string
}

const mockOrders: Order[] = [
  {
    id: "1",
    orderNumber: "ORD-2024-001",
    customer: {
      name: "Marie Dubois",
      email: "marie@example.com",
      avatar: "/woman-avatar.png",
    },
    items: [
      { name: 'MacBook Pro 16"', quantity: 1, price: 2499 },
      { name: "AirPods Pro", quantity: 1, price: 249 },
    ],
    total: 2748,
    status: "delivered",
    paymentStatus: "paid",
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-18T14:20:00Z",
    shippingAddress: "123 Rue de la Paix, 75001 Paris",
  },
  {
    id: "2",
    orderNumber: "ORD-2024-002",
    customer: {
      name: "Jean Martin",
      email: "jean@example.com",
      avatar: "/man-avatar.png",
    },
    items: [{ name: "iPhone 15 Pro", quantity: 2, price: 1199 }],
    total: 2398,
    status: "shipped",
    paymentStatus: "paid",
    createdAt: "2024-01-14T15:45:00Z",
    updatedAt: "2024-01-16T09:15:00Z",
    shippingAddress: "456 Avenue des Champs, 69000 Lyon",
  },
  {
    id: "3",
    orderNumber: "ORD-2024-003",
    customer: {
      name: "Sophie Laurent",
      email: "sophie@example.com",
      avatar: "/woman-avatar-2.png",
    },
    items: [
      { name: "iPad Air", quantity: 1, price: 599 },
      { name: "Apple Watch", quantity: 1, price: 399 },
    ],
    total: 998,
    status: "processing",
    paymentStatus: "paid",
    createdAt: "2024-01-13T08:20:00Z",
    updatedAt: "2024-01-14T11:30:00Z",
    shippingAddress: "789 Boulevard Saint-Germain, 33000 Bordeaux",
  },
  {
    id: "4",
    orderNumber: "ORD-2024-004",
    customer: {
      name: "Pierre Durand",
      email: "pierre@example.com",
      avatar: "/man-avatar-2.png",
    },
    items: [{ name: "AirPods Pro", quantity: 3, price: 249 }],
    total: 747,
    status: "pending",
    paymentStatus: "pending",
    createdAt: "2024-01-12T16:10:00Z",
    updatedAt: "2024-01-12T16:10:00Z",
    shippingAddress: "321 Rue du Commerce, 31000 Toulouse",
  },
  {
    id: "5",
    orderNumber: "ORD-2024-005",
    customer: {
      name: "Emma Moreau",
      email: "emma@example.com",
      avatar: "/woman-avatar-3.png",
    },
    items: [{ name: 'MacBook Pro 16"', quantity: 1, price: 2499 }],
    total: 2499,
    status: "cancelled",
    paymentStatus: "refunded",
    createdAt: "2024-01-11T12:00:00Z",
    updatedAt: "2024-01-12T10:45:00Z",
    shippingAddress: "654 Place de la République, 13000 Marseille",
  },
]

const statusConfig = {
  pending: { label: "En attente", icon: Clock, color: "text-yellow-500 bg-yellow-500/10" },
  processing: { label: "En cours", icon: AlertCircle, color: "text-primary bg-primary/10" },
  shipped: { label: "Expédiée", icon: Truck, color: "text-blue-500 bg-blue-500/10" },
  delivered: { label: "Livrée", icon: CheckCircle, color: "text-chart-3 bg-chart-3/10" },
  cancelled: { label: "Annulée", icon: XCircle, color: "text-destructive bg-destructive/10" },
}

const paymentStatusConfig = {
  pending: { label: "En attente", color: "text-yellow-500 bg-yellow-500/10" },
  paid: { label: "Payée", color: "text-chart-3 bg-chart-3/10" },
  failed: { label: "Échouée", color: "text-destructive bg-destructive/10" },
  refunded: { label: "Remboursée", color: "text-blue-500 bg-blue-500/10" },
}

export function OrderTable() {
  const [orders, setOrders] = useState<Order[]>(mockOrders)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [paymentFilter, setPaymentFilter] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage] = useState(10)

  // Filter orders
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || order.status === statusFilter
    const matchesPayment = paymentFilter === "all" || order.paymentStatus === paymentFilter

    return matchesSearch && matchesStatus && matchesPayment
  })

  // Pagination
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedOrders = filteredOrders.slice(startIndex, startIndex + itemsPerPage)

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus as any, updatedAt: new Date().toISOString() } : order,
      ),
    )
  }

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <ShoppingCart className="h-5 w-5" />
              <span>Gestion des commandes</span>
            </CardTitle>
            <CardDescription>Suivez et gérez toutes vos commandes en temps réel</CardDescription>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" className="bg-transparent border-border/50">
              <Filter className="h-4 w-4 mr-2" />
              Filtres avancés
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher par numéro, client ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-input border-border/50"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-48 bg-input border-border/50">
              <SelectValue placeholder="Statut commande" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les statuts</SelectItem>
              <SelectItem value="pending">En attente</SelectItem>
              <SelectItem value="processing">En cours</SelectItem>
              <SelectItem value="shipped">Expédiée</SelectItem>
              <SelectItem value="delivered">Livrée</SelectItem>
              <SelectItem value="cancelled">Annulée</SelectItem>
            </SelectContent>
          </Select>
          <Select value={paymentFilter} onValueChange={setPaymentFilter}>
            <SelectTrigger className="w-full sm:w-48 bg-input border-border/50">
              <SelectValue placeholder="Statut paiement" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les paiements</SelectItem>
              <SelectItem value="pending">En attente</SelectItem>
              <SelectItem value="paid">Payée</SelectItem>
              <SelectItem value="failed">Échouée</SelectItem>
              <SelectItem value="refunded">Remboursée</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Table */}
        <div className="rounded-lg border border-border/50 bg-card/30">
          <Table>
            <TableHeader>
              <TableRow className="border-border/50">
                <TableHead>Commande</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Articles</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Paiement</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedOrders.map((order) => {
                const status = statusConfig[order.status]
                const paymentStatus = paymentStatusConfig[order.paymentStatus]
                const StatusIcon = status.icon

                return (
                  <TableRow key={order.id} className="border-border/50">
                    <TableCell>
                      <div>
                        <p className="font-medium text-foreground">{order.orderNumber}</p>
                        <p className="text-xs text-muted-foreground">
                          Mis à jour: {new Date(order.updatedAt).toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={order.customer.avatar || "/placeholder.svg"} alt={order.customer.name} />
                          <AvatarFallback>{order.customer.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">{order.customer.name}</p>
                          <p className="text-xs text-muted-foreground">{order.customer.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm font-medium">{order.items.length} article(s)</p>
                        <p className="text-xs text-muted-foreground">
                          {order.items[0].name}
                          {order.items.length > 1 && ` +${order.items.length - 1} autre(s)`}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{formatCurrency(order.total)}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={status.color}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {status.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={paymentStatus.color}>
                        {paymentStatus.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString("fr-FR")}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            Voir détails
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Modifier
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuLabel>Changer le statut</DropdownMenuLabel>
                          <DropdownMenuItem onClick={() => updateOrderStatus(order.id, "processing")}>
                            <AlertCircle className="mr-2 h-4 w-4" />
                            En cours
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => updateOrderStatus(order.id, "shipped")}>
                            <Truck className="mr-2 h-4 w-4" />
                            Expédiée
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => updateOrderStatus(order.id, "delivered")}>
                            <CheckCircle className="mr-2 h-4 w-4" />
                            Livrée
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => updateOrderStatus(order.id, "cancelled")}
                            className="text-destructive"
                          >
                            <XCircle className="mr-2 h-4 w-4" />
                            Annuler
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between mt-6">
          <div className="text-sm text-muted-foreground">
            Affichage de {startIndex + 1} à {Math.min(startIndex + itemsPerPage, filteredOrders.length)} sur{" "}
            {filteredOrders.length} commandes
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="bg-transparent border-border/50"
            >
              <ChevronLeft className="h-4 w-4" />
              Précédent
            </Button>
            <div className="flex items-center space-x-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(page)}
                  className={currentPage === page ? "bg-primary" : "bg-transparent border-border/50"}
                >
                  {page}
                </Button>
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="bg-transparent border-border/50"
            >
              Suivant
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
