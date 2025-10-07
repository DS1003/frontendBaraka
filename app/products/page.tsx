import { ProtectedRoute } from "@/components/auth/protected-route"
import { Sidebar } from "@/components/layout/sidebar"
import { ProductTable } from "@/components/products/product-table"

export default function ProductsPage() {
  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-background">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Produits</h1>
              <p className="text-muted-foreground">Gérez votre catalogue de produits</p>
            </div>

            <ProductTable />
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
