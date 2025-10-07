import { ProtectedRoute } from "@/components/auth/protected-route"
import { Sidebar } from "@/components/layout/sidebar"
import { OrderDetails } from "@/components/orders/order-details"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

interface OrderDetailPageProps {
  params: {
    id: string
  }
}

export default function OrderDetailPage({ params }: OrderDetailPageProps) {
  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-background">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            <div className="flex items-center space-x-4">
              <Link href="/orders">
                <Button variant="outline" size="sm" className="bg-transparent border-border/50">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Retour aux commandes
                </Button>
              </Link>
            </div>

            <OrderDetails orderId={params.id} />
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
