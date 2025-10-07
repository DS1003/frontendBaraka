"use client"

import { useState } from "react"
import { useAuth } from "@/components/auth/auth-provider"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Settings,
  Download,
  Upload,
  Zap,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
  Home,
  TrendingUp,
  Package2,
  ShoppingBag,
  UserCheck,
  BellRing,
  BarChart2,
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: Home, badge: null },
  { name: "Produits", href: "/products", icon: Package2, badge: null },
  { name: "Commandes", href: "/orders", icon: ShoppingBag, badge: "12" },
  { name: "Utilisateurs", href: "/users", icon: UserCheck, badge: null },
  // Notifications supprimées du sidebar, déplacées dans le header
  { name: "Rapports", href: "/reports", icon: BarChart2, badge: null },
]

const tools = [
  { name: "Import Excel", href: "/import", icon: Upload, description: "Importer des données" },
  { name: "Export CSV", href: "/export", icon: Download, description: "Exporter des données" },
  { name: "WooCommerce", href: "/woocommerce", icon: Zap, description: "Synchronisation" },
]

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const { user, logout } = useAuth()
  const pathname = usePathname()

  return (
    <div
      className={cn(
        "flex flex-col h-screen bg-sidebar/95 backdrop-blur-sm border-r border-sidebar-border transition-all duration-300 animate-fade-in",
        collapsed ? "w-16" : "w-64",
        className,
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center shadow-sm">
              <TrendingUp className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-sidebar-foreground bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              StockFlow
            </span>
          </div>
        )}
        <div className="flex items-center gap-1">
          {!collapsed && <ThemeToggle />}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCollapsed(!collapsed)}
            className="text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link key={item.name} href={item.href}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent transition-all duration-200 group",
                    collapsed ? "px-2" : "px-3",
                    isActive && "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm",
                  )}
                >
                  <item.icon
                    className={cn("h-4 w-4 transition-transform group-hover:scale-110", collapsed ? "" : "mr-3")}
                  />
                  {!collapsed && (
                    <div className="flex items-center justify-between w-full">
                      <span>{item.name}</span>
                      {item.badge && (
                        <span className="bg-primary text-primary-foreground text-xs px-1.5 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </div>
                  )}
                </Button>
              </Link>
            )
          })}
        </nav>

        <Separator className="my-4 mx-2 bg-sidebar-border" />

        <div className="px-2">
          {!collapsed && (
            <p className="text-xs font-medium text-sidebar-foreground/60 mb-2 px-3 uppercase tracking-wider">Outils</p>
          )}
          <nav className="space-y-1">
            {tools.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link key={item.name} href={item.href}>
                  <Button
                    variant={isActive ? "secondary" : "ghost"}
                    className={cn(
                      "w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent transition-all duration-200 group",
                      collapsed ? "px-2" : "px-3",
                      isActive && "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm",
                    )}
                  >
                    <item.icon
                      className={cn("h-4 w-4 transition-transform group-hover:scale-110", collapsed ? "" : "mr-3")}
                    />
                    {!collapsed && (
                      <div className="flex flex-col items-start">
                        <span className="text-sm">{item.name}</span>
                        <span className="text-xs text-sidebar-foreground/50">{item.description}</span>
                      </div>
                    )}
                  </Button>
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      {/* User Menu supprimé du sidebar, déplacé dans le header */}
    </div>
  )
}
