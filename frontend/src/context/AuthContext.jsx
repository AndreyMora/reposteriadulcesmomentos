import { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(undefined)

export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(null)
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  // Inicializar desde sessionStorage al montar
  useEffect(() => {
    const storedToken = sessionStorage.getItem('accessToken')
    const storedUser = sessionStorage.getItem('user')

    if (storedToken && storedUser) {
      setAccessToken(storedToken)
      setUser(JSON.parse(storedUser))
    }

    setIsLoading(false)
  }, [])

  // Guardar en sessionStorage cuando cambien
  useEffect(() => {
    if (accessToken && user) {
      sessionStorage.setItem('accessToken', accessToken)
      sessionStorage.setItem('user', JSON.stringify(user))
    }
  }, [accessToken, user])

  const setAuth = (token, userData) => {
    setAccessToken(token)
    setUser(userData)
  }

  const clearAuth = () => {
    setAccessToken(null)
    setUser(null)
    sessionStorage.removeItem('accessToken')
    sessionStorage.removeItem('user')
  }

  const logout = () => {
    clearAuth()
  }

  const value = {
    accessToken,
    user,
    isLoading,
    setAuth,
    logout,
    clearAuth,
    isAuthenticated: !!accessToken
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

