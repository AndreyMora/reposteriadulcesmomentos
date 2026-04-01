import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { setAuthContext } from '@/lib/axios-client'
import { LoginPage } from '@/pages/LoginPage'
import { DashboardPage } from '@/pages/DashboardPage'
import { ProtectedRoute } from '@/components/protected-route'
import { useEffect } from 'react'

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
              <Navigate to="/dashboard" replace />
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
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App

