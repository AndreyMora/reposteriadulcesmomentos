"use client"

import * as React from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "@/context/AuthContext"
import { apiClient } from "@/lib/axios-client"
import { toast } from "sonner"

import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
} from "@/components/ui/sidebar"
import { 
	House,
	Gift, 
	ShoppingCart, 
	Users, 
	Package, 
	Van, 
	CakeSlice,
	ShoppingBag,
	Box
} from "lucide-react"


/* 
pedidos, inventario, ventas, proveedores, usuarios, notificaciones y alertas*/

const navData = {
	navMain: [
		{
			title: "Inicio",
			url: "/dashboard/inicio",
			icon: <House />,
		},
		{
			title: "Pedidos",
			url: "/dashboard/pedidos",
			icon: <Gift />,
		},
		{
			title: "Ventas",
			url: "/dashboard/ventas",
			icon: <ShoppingCart />,
		},
		{
			title: "Compras",
			url: "/dashboard/compras",
			icon: <ShoppingBag />,
		},
		{
			title: "Inventario",
			url: "/dashboard/inventario",
			icon: <Package />,
			items: [
				{
					title: "productos",
					url: "/dashboard/inventario/productos",
					icon: <Box />,
				},
				{
					title: "insumos",
					url: "/dashboard/inventario/insumos",
				},
				{
					title: "recetas",
					url: "/dashboard/inventario/recetas",
				},
			],
		},
		{
			title: "Clientes",
			url: "/dashboard/clientes",
			icon: <Users />,
		},
		{
			title: "Proveedores",
			url: "/dashboard/proveedores",
			icon: <Van />,
		},
		{
			title: "Usuarios",
			url: "/dashboard/usuarios",
			icon: <Users />,
		},
	]
}

export function AppSidebar({
	...props
}) {
	const navigate = useNavigate()
	const { user, logout } = useAuth()

	const handleLogout = async () => {
		try {
			await apiClient.post('/auth/logout')
			logout()
			toast.success('Sesión cerrada correctamente')
			navigate('/login', { replace: true })
		} catch (error) {
			const message = error.response?.data?.message || 'Error al cerrar sesión'
			toast.error(message)
			// Limpiar contexto de todas formas
			logout()
			navigate('/login', { replace: true })
		}
	}

	const userData = {
		name: user?.email || "Usuario",
		email: user?.email || "usuario@example.com",
		avatar: "/avatars/shadcn.jpg",
		onLogout: handleLogout
	}

	return (
		<Sidebar collapsible="icon" variant="inset" {...props}>
			<SidebarHeader>
				<SidebarMenu>
					<SidebarMenuItem>
						<SidebarMenuButton size="lg" asChild>
							<a href="/dashboard">
								<div
									className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
									<CakeSlice className="size-4" />
								</div>
								<div className="grid flex-1 text-left text-sm leading-tight">
									<span className="truncate font-medium">DulcesMomentos</span>
									<span className="truncate text-xs">v1.0</span>
								</div>
							</a>
						</SidebarMenuButton>
					</SidebarMenuItem>
				</SidebarMenu>
			</SidebarHeader>
			<SidebarContent>
				<NavMain items={navData.navMain} />
			</SidebarContent>
			<SidebarFooter>
				<NavUser user={userData} />
			</SidebarFooter>
		</Sidebar>
	);
}
