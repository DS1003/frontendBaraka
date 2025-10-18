import { ProtectedRoute } from "@/components/auth/protected-route"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { TopProducts } from "@/components/dashboard/top-products"
import { RecentOrders } from "@/components/dashboard/recent-orders"
import { Alerts } from "@/components/dashboard/alerts"
import { QuickPanel } from "@/components/dashboard/quick-panel"

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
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

          <div className="lg:col-span-1">
            <QuickPanel />
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
