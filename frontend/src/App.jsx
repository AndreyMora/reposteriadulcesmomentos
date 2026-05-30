import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { setAuthContext } from '@/lib/axios-client'
import { LoginPage } from '@/pages/LoginPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { ProtectedRoute } from '@/components/protected-route'
import { useEffect } from 'react'
import { InicioPage } from '@/pages/Modulos/InicioPage'
import { PedidosPage } from '@/pages/Modulos/PedidosPage'
import { VentasPage } from '@/pages/Modulos/VentasPage'
import { InventarioPage } from '@/pages/Modulos/InventarioPage'
import { UsuariosPage } from '@/pages/Modulos/UsuariosPage'
import { ProductosPage } from './pages/Modulos/Inventario/ProductosPage'
import { InsumosPage } from './pages/Modulos/Inventario/InsumosPage'
import { RecetasPage } from './pages/Modulos/Inventario/RecetasPage'
import { ProveedoresView } from "@/pages/Modulos/proveedores/ProveedoresView";
import { ClientesPage } from '@/pages/Modulos/ClientesPage'
import { ComprasPage } from '@/pages/Modulos/Compras/ComprasPage'
import { NuevaCompraPage } from '@/pages/Modulos/Compras/nueva/NuevaCompraPage'
import { Toaster } from "@/components/ui/sonner";

function App() {
	const authContext = useAuth()

	// Establecer contexto de autenticación en el cliente HTTP
	useEffect(() => {
		setAuthContext(authContext)
	}, [authContext])

	return (
		<BrowserRouter>
			<Routes>
				<Route
					path="/"
					element={
						authContext.isAuthenticated ? (
							<Navigate to="/dashboard/inicio" replace />
						) : (
							<Navigate to="/login" replace />
						)
					}
				/>
				<Route path="/login" element={<LoginPage />} />
				<Route
					path="/dashboard"
					element={
						<ProtectedRoute>
							<DashboardPage />
						</ProtectedRoute>
					}
				>
					<Route index element={<Navigate to="/dashboard/inicio" replace />} />
					<Route path="inicio" element={<InicioPage />} />
					<Route path="pedidos" element={<PedidosPage />} />
					<Route path="ventas" element={<VentasPage />} />
					<Route path="inventario" element={<InventarioPage />}>
						<Route path="productos" element={<ProductosPage />} />
						<Route path="insumos" element={<InsumosPage />} />
						<Route path="recetas" element={<RecetasPage />} />
					</Route>
					<Route path="proveedores" element={<ProveedoresView />} />
					<Route path="clientes" element={<ClientesPage />} />
					<Route path="compras" element={<ComprasPage />} />
					<Route path="compras/nueva" element={<NuevaCompraPage />} />
					<Route path="usuarios" element={<UsuariosPage />} />
				</Route>
			</Routes>
			<Toaster />
		</BrowserRouter>
	)
}

export default App
