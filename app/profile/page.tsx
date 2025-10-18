import { ProtectedRoute } from "@/components/auth/protected-route"
import { useAuth } from "@/components/auth/auth-provider"

export default function ProfilePage() {
  const { user } = useAuth()
  return (
    <ProtectedRoute>
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Mon profil</h2>
        {user ? (
          <div className="space-y-3 max-w-md">
            <div className="text-sm text-muted-foreground">Nom</div>
            <div className="font-medium text-foreground">{user.name}</div>
            <div className="text-sm text-muted-foreground">Email</div>
            <div className="font-medium text-foreground">{user.email}</div>
          </div>
        ) : (
          <div className="text-muted-foreground">Aucun utilisateur connecté</div>
        )}
      </div>
    </ProtectedRoute>
  )
}

