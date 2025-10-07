import { ProtectedRoute } from "@/components/auth/protected-route"
import { Sidebar } from "@/components/layout/sidebar"
import { UserTable } from "@/components/users/user-table"
import { RolePermissions } from "@/components/users/role-permissions"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function UsersPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <div className="flex h-screen bg-background">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Utilisateurs</h1>
              <p className="text-muted-foreground">Gérez votre équipe et les permissions d'accès</p>
            </div>

            <Tabs defaultValue="users" className="space-y-6">
              <TabsList className="grid w-full grid-cols-2 bg-muted/20">
                <TabsTrigger value="users">Utilisateurs</TabsTrigger>
                <TabsTrigger value="roles">Rôles & Permissions</TabsTrigger>
              </TabsList>

              <TabsContent value="users" className="space-y-6">
                <UserTable />
              </TabsContent>

              <TabsContent value="roles" className="space-y-6">
                <RolePermissions />
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  )
}
