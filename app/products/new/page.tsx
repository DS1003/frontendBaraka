import { ProtectedRoute } from "@/components/auth/protected-route"
import { Sidebar } from "@/components/layout/sidebar"
import { ProductForm } from "@/components/products/product-form"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NewProductPage() {
  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-background">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            <div className="flex items-center space-x-4">
              <Link href="/products">
                <Button variant="outline" size="sm" className="bg-transparent border-border/50">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Retour
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Nouveau produit</h1>
                <p className="text-muted-foreground">Ajoutez un nouveau produit à votre catalogue</p>
              </div>
            </div>

            <ProductForm />
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
