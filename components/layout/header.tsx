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
import { LogOut, User, Settings, BellRing, Check, X as XIcon } from "lucide-react"
import { useEffect } from "react"
import { jsonFetch } from '@/lib/api'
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
	const [notifications, setNotifications] = useState<any[]>([])
	const [notifLoading, setNotifLoading] = useState(true)

	useEffect(() => {
		let active = true
		const fetchNotifs = () => {
			setNotifLoading(true)
			jsonFetch('/api/notifications')
				.then(data => {
					if (!active) return
					setNotifications(data)
					const unread = data.filter((n:any) => !n.read).length
					const badgeEl = document.getElementById('notif-badge')
					if (badgeEl) badgeEl.textContent = String(unread)
					const listEl = document.getElementById('notif-list')
					if (listEl) {
						listEl.innerHTML = ''
						if (data.length === 0) {
							listEl.innerHTML = '<div class="p-2 text-muted-foreground text-sm">Aucune notification récente</div>'
						} else {
							data.slice(0, 10).forEach((n:any) => {
								const div = document.createElement('div')
								div.className = 'p-2 border-b border-border/50'
								div.innerHTML = `<div class="text-sm font-medium">${n.title}</div><div class="text-xs text-muted-foreground">${n.message}</div>`
								listEl.appendChild(div)
							})
						}
					}
					setNotifLoading(false)
				})
				.catch(() => setNotifLoading(false))
		}
		fetchNotifs()
		const interval = setInterval(fetchNotifs, 10000)
		return () => { active = false; clearInterval(interval) }
	}, [])

	const markAllRead = () => {
		jsonFetch('/api/notifications/mark-read', { method: 'POST' })
			.then(() => {
				setNotifications((prev) => prev.map(n => ({ ...n, read: true })))
				const badgeEl = document.getElementById('notif-badge')
				if (badgeEl) badgeEl.textContent = '0'
				const listEl = document.getElementById('notif-list')
				if (listEl) {
					// mettre à jour l'affichage pour montrer que c'est lu
				}
			})
			.catch(() => { /* ignore */ })
	}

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
								<Button variant="ghost" className="relative p-2 rounded-full hover:bg-muted transition-colors" aria-label="Notifications">
									<BellRing className="h-6 w-6 text-primary" />
									{/* Badge dynamique */}
									{/** badge non-lus */}
									<span id="notif-badge" className="absolute -top-1 -right-1 bg-destructive text-white text-xs px-1.5 py-0.5 rounded-full shadow">0</span>
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent align="end" className="w-80 animate-slide-in">
								<DropdownMenuLabel>Notifications</DropdownMenuLabel>
								<DropdownMenuSeparator />
								<div id="notif-list" className="max-h-64 overflow-y-auto">
									<div className="p-2 text-muted-foreground text-sm">Chargement...</div>
								</div>
								<DropdownMenuSeparator />
								<div className="px-3 py-2 flex items-center justify-between">
									<Button variant="ghost" size="sm" id="mark-read-btn">
										<Check className="mr-2 h-4 w-4" /> Tout marquer lu
									</Button>
									<Button variant="ghost" size="sm">
										<Link href="/notifications">Voir tout</Link>
									</Button>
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
