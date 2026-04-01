import axios from 'axios'

let authContext = null

// Función para establecer el contexto de autenticación
export const setAuthContext = (context) => {
  authContext = context
}

// Crear cliente HTTP base
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  withCredentials: true // OBLIGATORIO para enviar/recibir cookies httpOnly
})

// Flag para evitar loops infinitos en refresh
let isRefreshing = false
let failedQueue = []

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error)
    } else {
      prom.resolve(token)
    }
  })

  isRefreshing = false
  failedQueue = []
}

// Interceptor de request: agregar Authorization header
apiClient.interceptors.request.use(
  (config) => {
    if (authContext?.accessToken) {
      config.headers.Authorization = `Bearer ${authContext.accessToken}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Interceptor de response: manejar 401 y refresh automático
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config

    // Si error es 401 y no hemos intentado refresh aún
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // Si ya estamos refrescando, esperar a que termine
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject })
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`
            return apiClient(originalRequest)
          })
          .catch((err) => Promise.reject(err))
      }

      originalRequest._retry = true
      isRefreshing = true

      try {
        // Intentar refrescar token
        const response = await apiClient.post('/auth/refresh')
        const { accessToken, user } = response.data

        // Actualizar contexto de autenticación
        if (authContext) {
          authContext.setAuth(accessToken, user)
        }

        // Procesar queue de requests esperando
        processQueue(null, accessToken)

        // Reintentar request original con nuevo token
        originalRequest.headers.Authorization = `Bearer ${accessToken}`
        return apiClient(originalRequest)
      } catch (refreshError) {
        // Si refresh falla, limpiar contexto y redirigir a login
        processQueue(refreshError, null)

        if (authContext) {
          authContext.clearAuth()
        }

        // Redirigir a login en el navegador
        window.location.href = '/login'

        return Promise.reject(refreshError)
      }
    }

    // Si error es 403, mostrar error de permisos (se maneja en componentes)
    if (error.response?.status === 403) {
      return Promise.reject({
        ...error,
        message: 'No tienes permisos para realizar esta acción'
      })
    }

    return Promise.reject(error)
  }
)

export default apiClient

