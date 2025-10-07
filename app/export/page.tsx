import { ProtectedRoute } from "@/components/auth/protected-route"
import { Sidebar } from "@/components/layout/sidebar"
import { CsvExport } from "@/components/import-export/csv-export"

export default function ExportPage() {
  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-background">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Export CSV</h1>
              <p className="text-muted-foreground">Exportez vos données au format CSV ou Excel</p>
            </div>

            <CsvExport />
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
