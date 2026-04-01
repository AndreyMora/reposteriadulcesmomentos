# Frontend - DulcesMomentos

Interfaz de usuario moderna construida con React, Vite y componentes de shadcn/ui.

## 🚀 Características

- **Autenticación segura** con JWT y cookies httpOnly
- **Enrutamiento dinámico** con rutas protegidas
- **Gestión de estado** con React Context + TanStack Query
- **Componentes reutilizables** de shadcn/ui
- **Interfaz responsiva** con Tailwind CSS
- **Manejo automático de refresh tokens** con interceptores HTTP

## 📋 Requisitos

- Node.js 20 o superior
- npm o yarn

## 🔧 Instalación

```bash
# Instalar dependencias
npm install

# Crear archivo de configuración
echo "VITE_API_URL=http://localhost:3000/api" > .env.local
```

## 🏃 Desarrollo

```bash
# Iniciar servidor de desarrollo
npm run dev
```

Acceder en: `http://localhost:5173`

## 🔨 Build para producción

```bash
npm run build
```

## 🔍 Linting

```bash
npm run lint
```

## 📂 Estructura de carpetas

```
src/
├── pages/                    # Páginas principales
│   ├── LoginPage.jsx        # Página de login
│   └── DashboardPage.jsx    # Página principal (protegida)
│
├── components/              # Componentes reutilizables
│   ├── login-form.jsx       # Formulario de login
│   ├── app-sidebar.jsx      # Sidebar principal
│   ├── nav-*.jsx            # Componentes de navegación
│   ├── protected-route.jsx  # Wrapper para rutas privadas
│   └── ui/                  # Componentes de shadcn/ui
│
├── context/                 # Context API
│   └── AuthContext.jsx      # Contexto de autenticación
│
├── hooks/                   # Custom hooks
│   └── useLogin.js          # Hook para login
│
├── lib/                     # Utilidades
│   ├── axios-client.js      # Cliente HTTP con interceptores
│   └── utils.js             # Funciones auxiliares
│
├── App.jsx                  # Componente raíz con enrutador
└── main.jsx                 # Punto de entrada
```

## 🔐 Flujo de autenticación

### Login
```javascript
1. Usuario ingresa credenciales en LoginPage
2. useLogin() hook envía POST /api/auth/login
3. Backend retorna accessToken + refreshToken
4. Frontend guarda accessToken en sessionStorage
5. RefreshToken se almacena automáticamente en httpOnly cookie
6. Usuario es redirigido a /dashboard
```

### Request protegido
```javascript
1. Interceptor de Axios agrega Authorization header
2. Backend valida accessToken
3. Si es válido: responde exitosamente
4. Si expiró (401): interceptor llama POST /api/auth/refresh
5. Nueva cookie + accessToken se usan automáticamente
6. Request original se reintenta
```

### Logout
```javascript
1. Usuario hace clic en "Cerrar sesión"
2. Llama POST /api/auth/logout
3. Backend revoca sesión y limpia cookie
4. Frontend limpia sessionStorage y contexto
5. Usuario es redirigido a /login
```

## 🛠️ Configuración de variables de entorno

Crear archivo `.env.local`:

```env
# URL de la API del backend
VITE_API_URL=http://localhost:3000/api
```

**En desarrollo**: URL local (http://localhost:3000/api)
**En producción**: URL del servidor

## 📦 Dependencias principales

- **react-router-dom** - Enrutamiento
- **@tanstack/react-query** - Gestión de estado del servidor
- **axios** - Cliente HTTP
- **tailwindcss** - Estilos
- **shadcn/ui** - Componentes de UI
- **lucide-react** - Iconos
- **sonner** - Notificaciones

## 🎯 Componentes clave

### AuthContext
Gestiona:
- `accessToken` - Token JWT actual
- `user` - Información del usuario autenticado
- `isAuthenticated` - Bandera de autenticación
- Métodos: `setAuth()`, `logout()`, `clearAuth()`

### apiClient (axios-client.js)
Características:
- Interceptor de request: agrega header Authorization
- Interceptor de response: detecta 401 y refresca token automáticamente
- Retry automático con queue de requests en espera
- Soporte para cookies httpOnly con `withCredentials: true`

### ProtectedRoute
Valida autenticación antes de renderizar:
- Si no hay accessToken → redirige a /login
- Si hay token → renderiza componente protegido
- Muestra spinner mientras carga autenticación

## 🚦 Rutas disponibles

| Ruta | Tipo | Componente | Descripción |
|------|------|-----------|-------------|
| `/` | Pública | Navigate | Redirige a /login o /dashboard |
| `/login` | Pública | LoginPage | Formulario de autenticación |
| `/dashboard` | Privada | DashboardPage | Panel principal (requiere autenticación) |

## 🔄 Ciclo de vida del token

```
Login
  ↓
accessToken guardado en sessionStorage (15 minutos)
refreshToken en httpOnly cookie (7 días)
  ↓
Usuario navega dentro de la app
  ↓
Requests incluyen Authorization header automáticamente
  ↓
Si accessToken expira:
  - Interceptor detecta 401
  - Llama POST /api/auth/refresh automáticamente
  - Recibe nuevo accessToken
  - Reintenta request original
  ↓
Si refreshToken expira:
  - Logout automático
  - Redirige a /login
```

## 🧪 Testing

Actualmente no hay tests configurados. Para agregar:

```bash
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom
```

## 📊 Rendimiento

- **Code splitting** automático con Vite
- **Lazy loading** de rutas con React.lazy()
- **Cache** de queries con TanStack Query
- **Minificación** en build de producción

## 🐛 Debugging

Para debugging de TanStack Query:
```bash
npm install @tanstack/react-query-devtools --save-dev
```

Luego agregar en App.jsx:
```jsx
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

<QueryClientProvider client={queryClient}>
  {/* ... */}
  <ReactQueryDevtools initialIsOpen={false} />
</QueryClientProvider>
```

## 🚀 Deployment

### Vercel, Netlify, etc.

1. Build: `npm run build`
2. Output: carpeta `dist/`
3. Configurar variable de entorno `VITE_API_URL` en el panel

## 📝 Notas de desarrollo

- Los componentes usan `"use client"` al inicio para compatibilidad
- Tailwind CSS está configurado con Vite
- Los colores y tema se pueden personalizar en `tailwind.config.js`
- Mantener sessionStorage limpio al cambiar usuarios

## 🤝 Contribución

Antes de hacer commit:
```bash
npm run lint
```

## 📄 Licencia

MIT

