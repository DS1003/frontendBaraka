import { ProtectedRoute } from "@/components/auth/protected-route"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { TopProducts } from "@/components/dashboard/top-products"
import { RecentOrders } from "@/components/dashboard/recent-orders"
import { Alerts } from "@/components/dashboard/alerts"

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <div className="p-6 space-y-6">
        <StatsCards />

        <div className="grid gap-6 lg:grid-cols-2">
          <RevenueChart />
          <div className="space-y-6">
            <TopProducts />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <RecentOrders />
          <Alerts />
        </div>
      </div>
    </ProtectedRoute>
  )
}
