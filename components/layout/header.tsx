"use client"

import type React from "react"
import { useAuth } from "@/components/auth/auth-provider"

import { useState } from "react"
import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { LogOut, User, Settings, BellRing } from "lucide-react"
import { usePathname } from "next/navigation"

const navigation = [
	{ name: "Dashboard", href: "/dashboard" },
	{ name: "Produits", href: "/products" },
	{ name: "Commandes", href: "/orders" },
	{ name: "Utilisateurs", href: "/users" },
	{ name: "Rapports", href: "/reports" },
]

export function DashboardHeader() {
	const { user, logout } = useAuth()
	const pathname = usePathname()
	const [menuOpen, setMenuOpen] = useState(false)

	return (
		<header className="w-full px-6 py-4 border-b border-border bg-background/80 backdrop-blur-sm flex items-center justify-between">
					<div>
						<h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
						<p className="text-muted-foreground text-sm">Vue d'ensemble de votre activité</p>
					</div>
					<div className="flex items-center gap-3">
						{/* Bouton notifications moderne */}
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button variant="ghost" className="relative p-2 rounded-full hover:bg-muted transition-colors">
									<BellRing className="h-6 w-6 text-primary" />
									{/* Badge dynamique */}
									<span className="absolute -top-1 -right-1 bg-destructive text-white text-xs px-1.5 py-0.5 rounded-full shadow">3</span>
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent align="end" className="w-80 animate-slide-in">
								<DropdownMenuLabel>Notifications</DropdownMenuLabel>
								<DropdownMenuSeparator />
								{/* Ici on peut afficher la liste des notifications dynamiques */}
								<div className="max-h-64 overflow-y-auto">
									{/* ... notifications dynamiques ... */}
									<div className="p-2 text-muted-foreground text-sm">Aucune notification récente</div>
								</div>
							</DropdownMenuContent>
						</DropdownMenu>
						{/* Bouton profil unique */}
						{user && (
							<DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
								<DropdownMenuTrigger asChild>
									<Button variant="ghost" className="flex items-center gap-2 px-3 py-1">
										<Avatar className="h-8 w-8">
											<AvatarImage src={user.avatar || "/placeholder.svg"} />
											<AvatarFallback>{user.name?.charAt(0) || "U"}</AvatarFallback>
										</Avatar>
										<span className="text-sm font-medium text-foreground">{user.name}</span>
									</Button>
								</DropdownMenuTrigger>
								<DropdownMenuContent align="end" className="w-56 animate-slide-in">
									<DropdownMenuLabel>Mon compte</DropdownMenuLabel>
									<DropdownMenuSeparator />
									<DropdownMenuItem className="cursor-pointer">
										<User className="mr-2 h-4 w-4" />
										Profil
									</DropdownMenuItem>
									<DropdownMenuItem className="cursor-pointer">
										<Settings className="mr-2 h-4 w-4" />
										Paramètres
									</DropdownMenuItem>
									<DropdownMenuSeparator />
									<DropdownMenuItem onClick={logout} className="text-destructive cursor-pointer">
										<LogOut className="mr-2 h-4 w-4" />
										Déconnexion
									</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						)}
					</div>
		</header>
	)
}
