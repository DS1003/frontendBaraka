"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Shield, ShieldCheck, Users, Edit, Plus } from "lucide-react"

const roles = [
  {
    id: "admin",
    name: "Administrateur",
    description: "Accès complet à toutes les fonctionnalités",
    userCount: 1,
    permissions: [
      "Dashboard",
      "Produits",
      "Commandes",
      "Utilisateurs",
      "Rapports",
      "Paramètres",
      "WooCommerce",
      "Import/Export",
    ],
    color: "text-destructive bg-destructive/10",
  },
  {
    id: "manager",
    name: "Manager",
    description: "Gestion des produits, commandes et rapports",
    userCount: 2,
    permissions: ["Dashboard", "Produits", "Commandes", "Rapports", "WooCommerce"],
    color: "text-primary bg-primary/10",
  },
  {
    id: "user",
    name: "Utilisateur",
    description: "Accès limité aux produits et commandes",
    userCount: 2,
    permissions: ["Dashboard", "Produits", "Commandes"],
    color: "text-muted-foreground bg-muted",
  },
]

export function RolePermissions() {
  return (
    <div className="space-y-6">
      {/* Role Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        {roles.map((role) => (
          <Card key={role.id} className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className={role.color}>
                  {role.id === "admin" ? (
                    <ShieldCheck className="h-3 w-3 mr-1" />
                  ) : role.id === "manager" ? (
                    <Shield className="h-3 w-3 mr-1" />
                  ) : (
                    <Users className="h-3 w-3 mr-1" />
                  )}
                  {role.name}
                </Badge>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                  <Edit className="h-3 w-3" />
                </Button>
              </div>
              <CardDescription>{role.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Utilisateurs</span>
                  <span className="font-medium">{role.userCount}</span>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Permissions</p>
                  <div className="flex flex-wrap gap-1">
                    {role.permissions.slice(0, 3).map((permission) => (
                      <Badge key={permission} variant="outline" className="text-xs">
                        {permission}
                      </Badge>
                    ))}
                    {role.permissions.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{role.permissions.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed Permissions Table */}
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Matrice des permissions</CardTitle>
              <CardDescription>Vue détaillée des permissions par rôle</CardDescription>
            </div>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Nouveau rôle
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-border/50 bg-card/30">
            <Table>
              <TableHeader>
                <TableRow className="border-border/50">
                  <TableHead>Permission</TableHead>
                  <TableHead className="text-center">Administrateur</TableHead>
                  <TableHead className="text-center">Manager</TableHead>
                  <TableHead className="text-center">Utilisateur</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {[
                  "Dashboard",
                  "Produits",
                  "Commandes",
                  "Utilisateurs",
                  "Rapports",
                  "Paramètres",
                  "WooCommerce",
                  "Import/Export",
                ].map((permission) => (
                  <TableRow key={permission} className="border-border/50">
                    <TableCell className="font-medium">{permission}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary" className="text-chart-3 bg-chart-3/10">
                        ✓
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      {roles[1].permissions.includes(permission) ? (
                        <Badge variant="secondary" className="text-chart-3 bg-chart-3/10">
                          ✓
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="text-muted-foreground bg-muted">
                          ✗
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {roles[2].permissions.includes(permission) ? (
                        <Badge variant="secondary" className="text-chart-3 bg-chart-3/10">
                          ✓
                        </Badge>
                      ) : (
                        <Badge variant="secondary" className="text-muted-foreground bg-muted">
                          ✗
                        </Badge>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
