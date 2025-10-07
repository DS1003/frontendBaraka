"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useToast } from "@/hooks/use-toast"
import { Save, Upload, User, Mail, Shield, Key } from "lucide-react"

interface UserFormProps {
  user?: any
  onSave?: (user: any) => void
  onCancel?: () => void
}

const permissions = [
  { id: "dashboard", label: "Dashboard", description: "Accès au tableau de bord" },
  { id: "products", label: "Produits", description: "Gérer les produits" },
  { id: "orders", label: "Commandes", description: "Gérer les commandes" },
  { id: "users", label: "Utilisateurs", description: "Gérer les utilisateurs" },
  { id: "reports", label: "Rapports", description: "Consulter les rapports" },
  { id: "settings", label: "Paramètres", description: "Modifier les paramètres" },
  { id: "woocommerce", label: "WooCommerce", description: "Gérer l'intégration WooCommerce" },
  { id: "import_export", label: "Import/Export", description: "Importer et exporter des données" },
]

export function UserForm({ user, onSave, onCancel }: UserFormProps) {
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    role: user?.role || "user",
    isActive: user?.isActive ?? true,
    permissions: user?.permissions || [],
    sendInvitation: !user, // Send invitation for new users
  })

  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      onSave?.(formData)
      toast({
        title: user ? "Utilisateur modifié" : "Utilisateur créé",
        description: user
          ? "L'utilisateur a été modifié avec succès."
          : "L'utilisateur a été créé et une invitation a été envoyée.",
      })
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la sauvegarde.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handlePermissionChange = (permissionId: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      permissions: checked ? [...prev.permissions, permissionId] : prev.permissions.filter((p) => p !== permissionId),
    }))
  }

  const handleRoleChange = (role: string) => {
    let defaultPermissions: string[] = []

    switch (role) {
      case "admin":
        defaultPermissions = permissions.map((p) => p.id)
        break
      case "manager":
        defaultPermissions = ["dashboard", "products", "orders", "reports", "woocommerce"]
        break
      case "user":
        defaultPermissions = ["dashboard", "products", "orders"]
        break
    }

    setFormData((prev) => ({
      ...prev,
      role,
      permissions: defaultPermissions,
    }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Basic Information */}
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span>Informations personnelles</span>
            </CardTitle>
            <CardDescription>Informations de base de l'utilisateur</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={user?.avatar || "/placeholder.svg"} alt={formData.name} />
                <AvatarFallback className="text-lg">{formData.name.charAt(0) || "U"}</AvatarFallback>
              </Avatar>
              <Button type="button" variant="outline" className="bg-transparent border-border/50">
                <Upload className="h-4 w-4 mr-2" />
                Changer la photo
              </Button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Nom complet *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Ex: Marie Dubois"
                className="bg-input border-border/50"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Adresse email *</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="marie@stockflow.com"
                  className="pl-10 bg-input border-border/50"
                  required
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="isActive"
                checked={formData.isActive}
                onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, isActive: checked }))}
              />
              <Label htmlFor="isActive">Compte actif</Label>
            </div>

            {!user && (
              <div className="flex items-center space-x-2">
                <Switch
                  id="sendInvitation"
                  checked={formData.sendInvitation}
                  onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, sendInvitation: checked }))}
                />
                <Label htmlFor="sendInvitation">Envoyer une invitation par email</Label>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Role & Permissions */}
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="h-5 w-5" />
              <span>Rôle et permissions</span>
            </CardTitle>
            <CardDescription>Définissez le rôle et les permissions de l'utilisateur</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="role">Rôle *</Label>
              <Select value={formData.role} onValueChange={handleRoleChange}>
                <SelectTrigger className="bg-input border-border/50">
                  <SelectValue placeholder="Sélectionner un rôle" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Administrateur</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                  <SelectItem value="user">Utilisateur</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                Le rôle détermine les permissions par défaut de l'utilisateur
              </p>
            </div>

            <div className="space-y-3">
              <Label className="flex items-center space-x-2">
                <Key className="h-4 w-4" />
                <span>Permissions spécifiques</span>
              </Label>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {permissions.map((permission) => (
                  <div key={permission.id} className="flex items-start space-x-3">
                    <Checkbox
                      id={permission.id}
                      checked={formData.permissions.includes(permission.id)}
                      onCheckedChange={(checked) => handlePermissionChange(permission.id, checked as boolean)}
                    />
                    <div className="grid gap-1.5 leading-none">
                      <Label
                        htmlFor={permission.id}
                        className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        {permission.label}
                      </Label>
                      <p className="text-xs text-muted-foreground">{permission.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Actions */}
      <div className="flex justify-end space-x-4">
        <Button type="button" variant="outline" onClick={onCancel} className="bg-transparent border-border/50">
          Annuler
        </Button>
        <Button type="submit" disabled={isLoading} className="bg-primary hover:bg-primary/90">
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
              Sauvegarde...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 mr-2" />
              {user ? "Modifier" : "Créer"} l'utilisateur
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
