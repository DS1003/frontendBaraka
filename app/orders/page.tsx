import { ProtectedRoute } from "@/components/auth/protected-route"
import { Sidebar } from "@/components/layout/sidebar"
import { OrderTable } from "@/components/orders/order-table"

export default function OrdersPage() {
  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-background">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Commandes</h1>
              <p className="text-muted-foreground">Gérez et suivez toutes vos commandes</p>
            </div>

            <OrderTable />
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
