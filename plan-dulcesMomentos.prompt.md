# Plan: Navegación con autenticación JWT segura (httpOnly Cookies)

## Resumen

El backend maneja `refreshToken` en cookies httpOnly/secure (protegido contra XSS/CSRF), mientras retorna `accessToken` en el body. El frontend almacenará `accessToken` en sessionStorage y lo enviará en header `Authorization: Bearer <token>`. El `refreshToken` se maneja automáticamente por el navegador en cookies. TanStack Query con interceptor Axios detectará 401, llamará `POST /api/auth/refresh` (cookies se envían automáticamente con `withCredentials: true`) y reintentará la request original. Se crearán páginas de Login y Dashboard, reutilizando componentes existentes.

## Características clave

- **Seguridad**: `refreshToken` en httpOnly cookies, `accessToken` en sessionStorage
- **Persistencia de sesión**: sessionStorage permite mantener sesión tras refresco de página
- **Manejo automático de cookies**: `axios.create({ withCredentials: true })`
- **Refresh automático**: Interceptor de response detecta 401 y refresca tokens
- **Componentes reutilizados**: Login y Dashboard usan componentes existentes

## Steps de implementación

### 1. Instalar dependencias
**Archivo**: `frontend/package.json`

Agregar:
- `react-router-dom` - enrutamiento
- `@tanstack/react-query` - manejo de queries/mutations
- `axios` - cliente HTTP (las cookies se manejan automáticamente)

```bash
npm install react-router-dom @tanstack/react-query axios
```

### 2. Crear contexto de autenticación
**Archivo**: `src/context/AuthContext.jsx`

Contenido:
- Estado: `accessToken`, `user`, `isLoading`
- Funciones: `setAuth(accessToken, user)`, `logout()`, `clearAuth()`
- El `refreshToken` lo maneja el navegador automáticamente en cookies
- Guardar/recuperar `accessToken` y `user` de `sessionStorage`

Funcionalidades:
```javascript
- createContext() para AuthContext
- Provider component que enuelve la app
- useAuth() hook para acceder al contexto
- Inicializar desde sessionStorage al montar
- Limpiar sessionStorage al deslogarse
```

### 3. Configurar cliente HTTP con Axios
**Archivo**: `src/lib/axios-client.js`

Contenido:
```javascript
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  withCredentials: true  // OBLIGATORIO para enviar/recibir cookies
})
```

Interceptor de request:
- Agregar `Authorization: Bearer <accessToken>` si existe en contexto

Interceptor de response:
- Si error 401: Llamar `POST /api/auth/refresh` → guardar nuevo `accessToken` → reintentar request original
- Si error 403: Mostrar error de permisos (Sonner toast)
- Si error de refresh falla: Limpiar contexto y redirigir a `/login`

### 4. Configurar TanStack Query
**Archivo**: `src/main.jsx`

Contenido:
- Crear `QueryClient` con configuración de reintentos
- Envolver `App` con `QueryClientProvider`
- Usar cliente Axios configurado

```javascript
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 1000 * 60 * 5
    }
  }
})
```

### 5. Crear hook de login
**Archivo**: `src/hooks/useLogin.js`

Contenido:
```javascript
- useMutation que llama POST /api/auth/login
- Recibe email y password
- En success: guardar accessToken y user en contexto (sessionStorage)
- La cookie refreshToken se recibe automáticamente
- En error: mostrar error con Sonner
- Retornar { mutate: login, isPending, error }
```

### 6. Crear componente ProtectedRoute
**Archivo**: `src/components/protected-route.jsx`

Contenido:
```javascript
- ProtectedRoute component que valida accessToken
- Si no existe accessToken en contexto → redirige a /login
- Si existe → renderiza el componente protegido
- useAuth() para acceder al token
- useNavigate() para redirigir
```

### 7. Crear páginas críticas
**Archivos**: `src/pages/LoginPage.jsx`, `src/pages/DashboardPage.jsx`

#### LoginPage.jsx:
- Renderiza componente existente `LoginForm` (reutilizable desde `src/components/login-form.jsx`)
- Integración con `useLogin()` hook
- Redirigir a `/dashboard` después de login exitoso
- Layout simple: centrado, sin sidebar

#### DashboardPage.jsx:
- Renderiza layout existente con:
  - `AppSidebar` (componente existente)
  - Header con breadcrumb
  - Contenido principal (placeholder o componentes existentes)
- Disponible solo para usuarios autenticados (ProtectedRoute)

### 8. Configurar enrutador
**Archivo**: `src/App.jsx`

Cambios:
- Envolver con `BrowserRouter`
- Definir rutas:
  - `/` → redirigir a `/dashboard` o `/login` según autenticación
  - `/login` → `LoginPage` (pública)
  - `/dashboard` → `ProtectedRoute` + `DashboardPage` (privada)
- Usar `Routes` y `Route` de React Router

```javascript
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Navigate to={isAuth ? '/dashboard' : '/login'} />} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
  </Routes>
</BrowserRouter>
```

### 9. Actualizar sidebar navegable
**Archivo**: `src/components/app-sidebar.jsx`

Cambios:
- Cambiar URLs `#` por rutas reales con `Link` de React Router
- Ejemplo: `<Link to="/dashboard">Dashboard</Link>` en lugar de `href="#"`
- Agregar botón/ítem "Logout" que:
  - Llame `POST /api/auth/logout` con el refreshToken (se envía automáticamente)
  - Limpie contexto con `logout()`
  - Redirige a `/login`
- Importar `Link` y `useNavigate` de React Router
- Importar `useAuth` del contexto

```javascript
const handleLogout = async () => {
  try {
    await apiClient.post('/auth/logout')
    logout() // limpiar contexto
    navigate('/login')
  } catch (error) {
    // mostrar error
  }
}
```

### 10. Crear README raíz
**Archivo**: `/README.md`

Contenido:
- Descripción del proyecto (DulcesMomentos)
- Stack tecnológico:
  - Backend: Express.js, MySQL, Sequelize, JWT + RBAC
  - Frontend: React, Vite, TanStack Query, React Router
- Prerequisitos: Node.js 20+, MySQL 8+
- Instrucciones de instalación (backend y frontend)
- Instrucciones para ejecución simultánea (2 terminales o concurrently)
- Flujo de autenticación con diagrama o explicación
- URLs de acceso: http://localhost:5173 (frontend), http://localhost:3000 (backend)

### 11. Actualizar READMEs específicos
**Archivos**: `frontend/README.md`, `backend/README.md`

#### frontend/README.md:
- Descripción: Frontend con React + Vite
- Estructura de carpetas: src/pages, src/components, src/hooks, src/context, src/lib
- Variables de entorno:
  - `VITE_API_URL` (URL base del backend, ej: http://localhost:3000/api)
- Instrucciones de desarrollo:
  - `npm install`
  - `npm run dev`
  - Acceder en http://localhost:5173
- Build para producción: `npm run build`
- Flujo de autenticación: login → sessionStorage + cookies → dashboard protegida
- Arquitectura: contexto Auth, cliente Axios con interceptores, TanStack Query

#### backend/README.md:
- Mantener documentación existente
- Agregar sección de "Autenticación y Cookies":
  - Token JWT en header Authorization: Bearer
  - Refresh token en httpOnly cookie (sameSite=lax, secure en producción)
  - Endpoints:
    - `POST /auth/login` → retorna accessToken + refreshToken en cookie
    - `POST /auth/refresh` → retorna nuevo accessToken
    - `POST /auth/logout` → revoca sesión y limpia cookie
    - `POST /auth/logout-all` → revoca todas las sesiones
  - CORS configurado con `credentials: true`
- Variables de entorno específicas:
  - `COOKIE_SECURE` (true en producción)
  - `COOKIE_SAME_SITE` (lax o strict)
  - `CLIENT_URL` (origen permitido para CORS)

## Consideraciones de seguridad

1. **XSS Protection**: refreshToken en httpOnly cookie, no accesible desde JavaScript
2. **CSRF Protection**: sameSite cookie + verificación de origen (CORS)
3. **Token Expiration**: accessToken de 15 minutos, refreshToken de 7 días
4. **Session Tracking**: refreshToken almacenado hasheado en DB con userAgent e IP
5. **withCredentials**: obligatorio en Axios para que cookies httpOnly se incluyan

## Flujo de autenticación visual

```
Usuario login
    ↓
POST /api/auth/login (email, password)
    ↓
Backend verifica credenciales
    ↓
Retorna: accessToken (body) + refreshToken (httpOnly cookie)
    ↓
Frontend: guarda accessToken en sessionStorage + user en contexto
    ↓
Usuario accede a /dashboard (ProtectedRoute)
    ↓
Requests incluyen: Authorization: Bearer <accessToken> + cookie refreshToken automáticamente
    ↓
Si accessToken expira (401):
    Interceptor detecta 401
    ↓
    POST /api/auth/refresh (cookie se envía automáticamente)
    ↓
    Backend verifica refreshToken en cookie y retorna nuevo accessToken
    ↓
    Frontend guarda nuevo token y reintenta request original
    ↓
Si refresh falla:
    Limpiar sessionStorage y contexto
    Redirigir a /login
    ↓
Logout:
    POST /api/auth/logout (cookie se envía automáticamente)
    ↓
    Backend revoca sesión y limpia cookie
    ↓
    Frontend limpia sessionStorage y contexto
    ↓
    Redirige a /login
```

## Archivos a crear/modificar

### Crear:
- `src/context/AuthContext.jsx`
- `src/lib/axios-client.js`
- `src/hooks/useLogin.js`
- `src/components/protected-route.jsx`
- `src/pages/LoginPage.jsx`
- `src/pages/DashboardPage.jsx`
- `README.md` (raíz)
- `frontend/README.md` (actualizar)
- `backend/README.md` (actualizar)

### Modificar:
- `package.json` - agregar dependencias
- `src/main.jsx` - agregar QueryClientProvider
- `src/App.jsx` - enrutador con rutas
- `src/components/app-sidebar.jsx` - links navegables y logout
- `src/components/login-form.jsx` - integración con useLogin (si es necesario)

## Orden de implementación recomendado

1. Instalar dependencias
2. Crear contexto AuthContext
3. Crear cliente HTTP (axios-client)
4. Configurar TanStack Query en main.jsx
5. Crear hook useLogin
6. Crear ProtectedRoute
7. Crear páginas (LoginPage, DashboardPage)
8. Actualizar App.jsx con enrutador
9. Actualizar sidebar con links y logout
10. Crear/actualizar READMEs
11. Probar flujo completo (login → dashboard → logout)

## Variables de entorno necesarias

### Frontend (.env o .env.local)
```
VITE_API_URL=http://localhost:3000/api
```

### Backend (.env)
```
# Existentes...
COOKIE_SECURE=false  # true en producción con HTTPS
COOKIE_SAME_SITE=lax  # strict en producción
CLIENT_URL=http://localhost:5173
```

