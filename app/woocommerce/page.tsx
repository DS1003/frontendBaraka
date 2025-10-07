import { ProtectedRoute } from "@/components/auth/protected-route"
import { Sidebar } from "@/components/layout/sidebar"
import { ConnectionSetup } from "@/components/woocommerce/connection-setup"
import { SyncStatus } from "@/components/woocommerce/sync-status"
import { SyncLogs } from "@/components/woocommerce/sync-logs"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function WooCommercePage() {
  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-background">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">WooCommerce</h1>
              <p className="text-muted-foreground">Gérez votre intégration et synchronisation WooCommerce</p>
            </div>

            <Tabs defaultValue="connection" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3 bg-muted/20">
                <TabsTrigger value="connection">Configuration</TabsTrigger>
                <TabsTrigger value="sync">Synchronisation</TabsTrigger>
                <TabsTrigger value="logs">Logs</TabsTrigger>
              </TabsList>

              <TabsContent value="connection" className="space-y-6">
                <ConnectionSetup />
              </TabsContent>

              <TabsContent value="sync" className="space-y-6">
                <SyncStatus />
              </TabsContent>

              <TabsContent value="logs" className="space-y-6">
                <SyncLogs />
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
