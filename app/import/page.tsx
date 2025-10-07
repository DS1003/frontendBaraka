import { ProtectedRoute } from "@/components/auth/protected-route"
import { Sidebar } from "@/components/layout/sidebar"
import { ExcelImport } from "@/components/import-export/excel-import"

export default function ImportPage() {
  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-background">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Import Excel</h1>
              <p className="text-muted-foreground">Importez vos données depuis un fichier Excel avec mapping avancé</p>
            </div>

            <ExcelImport />
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
