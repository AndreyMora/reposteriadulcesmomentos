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
import { ProveedoresPage } from '@/pages/Modulos/ProveedoresPage'
import { UsuariosPage } from '@/pages/Modulos/UsuariosPage'
import { ClientesPage } from '@/pages/Modulos/ClientesPage'
import { ComprasPage } from '@/pages/Modulos/Compras/ComprasPage'
import { NuevaCompraPage } from '@/pages/Modulos/Compras/nueva/NuevaCompraPage'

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
					<Route path="inventario" element={<InventarioPage />} />
					<Route path="proveedores" element={<ProveedoresPage />} />
					<Route path="usuarios" element={<UsuariosPage />} />
					<Route path="clientes" element={<ClientesPage />} />
					<Route path="compras" element={<ComprasPage />} />
					<Route path="compras/nueva" element={<NuevaCompraPage />} />
				</Route>
			</Routes>
		</BrowserRouter>
	)
}

export default App
