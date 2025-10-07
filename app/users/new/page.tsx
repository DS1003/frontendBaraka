import { ProtectedRoute } from "@/components/auth/protected-route"
import { Sidebar } from "@/components/layout/sidebar"
import { UserForm } from "@/components/users/user-form"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NewUserPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <div className="flex h-screen bg-background">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            <div className="flex items-center space-x-4">
              <Link href="/users">
                <Button variant="outline" size="sm" className="bg-transparent border-border/50">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Retour
                </Button>
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Nouvel utilisateur</h1>
                <p className="text-muted-foreground">Invitez un nouveau membre à rejoindre votre équipe</p>
              </div>
            </div>

            <UserForm />
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
