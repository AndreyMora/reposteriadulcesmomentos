import { AppSidebar } from "@/components/app-sidebar"
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
} from "@/components/ui/sidebar"
import { Outlet, useLocation } from "react-router-dom"
import { ModeToggle } from "@/components/mode-toggle"

const routeNames = {
	inicio: "Inicio",
	pedidos: "Pedidos",
	ventas: "Ventas",
	compras: "Compras",
	inventario: "Inventario",
	clientes: "Clientes",
	proveedores: "Proveedores",
	usuarios: "Usuarios",
}

export function DashboardPage() {
	const location = useLocation()
	// Obtiene el último segmento de la ruta: /dashboard/clientes → "clientes"
	const segments = location.pathname.split("/").filter(Boolean)
	const currentSegment = segments[segments.length - 1]
	const currentPageName = routeNames[currentSegment] ?? "Inicio"

	return (
		<SidebarProvider>
			<AppSidebar />
			<SidebarInset>
				<header className="flex h-16 shrink-0 items-center gap-2">
					<div className="flex items-center gap-2 px-4">
						<SidebarTrigger className="-ml-1" />
						<Separator
							orientation="vertical"
							className="mr-2 h-4"
						/>
						<Breadcrumb>
							<BreadcrumbList>
								<BreadcrumbItem className="hidden md:block">
									<BreadcrumbLink href="/dashboard/inicio">
										Dashboard
									</BreadcrumbLink>
								</BreadcrumbItem>
								<BreadcrumbSeparator className="hidden md:block" />
								<BreadcrumbItem>
									<BreadcrumbPage>{currentPageName}</BreadcrumbPage>
								</BreadcrumbItem>
							</BreadcrumbList>
						</Breadcrumb>
					</div>
					<div className="ml-auto flex items-center gap-2 px-4">
						<ModeToggle />
					</div>
				</header>
				<Outlet />
			</SidebarInset>
		</SidebarProvider>
	)
}
