# DulcesMomentos

Una aplicación moderna de gestión construida especificamente para la repostería y pastelería _"Dulces Momentos"_.

## 📋 Descripción

DulcesMomentos es una aplicación web de gestión para agilizar los procesos de negocio de la pastelería, contando con una interfaz intuitiva y una seguridad robusta.

## Stack Tecnológico

### Backend
- **Express.js** - Framework web
- **MySQL** - Base de datos relacional
- **Sequelize** - ORM para Node.js
- **JWT (JSON Web Tokens)** - Autenticación segura
- **RBAC (Role-Based Access Control)** - Control de acceso basado en roles

### Frontend
- **React** - Biblioteca UI
- **Vite** - Bundler de próxima generación
- **TanStack Query** - Gestión de estado del servidor
- **React Router** - Enrutamiento de aplicación
- **Tailwind CSS** - Framework CSS utilitario
- **shadcn/ui** - Componentes de interfaz accesibles

## Prerequisitos

- **Node.js** 20 o superior
- **npm**
- **MySQL** 8 o superior

## Instalación y Ejecución

### 1. Clonar el repositorio

```bash
git clone <repository-url>
cd dulcesmomentos
```

### 2. Instalar y configurar el Backend

```bash
cd backend

# Copiar archivo de configuración
cp .env.example .env

# Instalar dependencias
npm install

# Crear base de datos en MySQL y ejecutar migraciones
npm run db:migrate

# (Opcional) Ejecutar seeders para datos de prueba
npm run db:seed

# Iniciar servidor en modo desarrollo
npm run dev
```

El backend estará disponible en: `http://localhost:3000`

### 3. Instalar y configurar el Frontend

```bash
cd frontend

# Crear archivo de variables de entorno
echo "VITE_API_URL=http://localhost:3000/api" > .env

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

El frontend estará disponible en: `http://localhost:5173`

### 4. Ejecutar ambas aplicaciones simultáneamente (Alternativa)

Desde la raíz del proyecto, en dos terminales separadas:

**Terminal 1 - Backend:**
```bash
cd backend && npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend && npm run dev
```

## Flujo de Autenticación

```
1. Usuario ingresa email y contraseña en /login
2. Frontend envía POST /api/auth/login
3. Backend verifica credenciales y retorna:
   - accessToken (en body) - válido por 15 minutos
   - refreshToken (en httpOnly cookie) - válido por 7 días
   - información del usuario (roles, permisos)
4. Frontend almacena accessToken en sessionStorage
5. Cada request incluye Authorization: Bearer <accessToken>
6. Si accessToken expira (401):
   - Interceptor automáticamente llama POST /api/auth/refresh
   - Usa refreshToken de la cookie (enviado automáticamente)
   - Obtiene nuevo accessToken y reintenta request
7. En logout:
   - POST /api/auth/logout revoca la sesión
   - Cookie refreshToken se elimina
   - sessionStorage se limpia
```

## Estructura del Proyecto

```
dulcesmomentos/
├── backend/
│   ├── src/
│   │   ├── app.js                 # Configuración principal de Express
│   │   ├── server.js              # Punto de entrada del servidor
│   │   ├── config/                # Configuración (DB, JWT, Swagger)
│   │   ├── database/              # Migraciones, modelos, seeders
│   │   ├── middlewares/           # Autenticación, autorización, manejo de errores
│   │   ├── modules/               # Módulos (auth, users, etc.)
│   │   ├── routes/                # Rutas principales
│   │   └── utils/                 # Utilidades (JWT, errores HTTP)
│   ├── tests/                     # Tests automatizados
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx                # Componente raíz con enrutador
│   │   ├── main.jsx               # Punto de entrada
│   │   ├── context/               # Context API (autenticación)
│   │   ├── hooks/                 # Custom hooks (useLogin, etc.)
│   │   ├── pages/                 # Páginas (LoginPage, DashboardPage)
│   │   ├── components/            # Componentes reutilizables
│   │   ├── lib/                   # Utilidades (axios-client, etc.)
│   │   └── assets/                # Archivos estáticos
│   ├── package.json
│   └── README.md
│
└── README.md (este archivo)
```

## 🔑 Variables de Entorno

### Backend (.env)

```env
# Servidor
NODE_ENV=development
PORT=3000

# Base de datos
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=dulcesmomentos
DB_USER=root
DB_PASSWORD=

# JWT
JWT_ACCESS_SECRET=your_secret_key_here
JWT_REFRESH_SECRET=your_refresh_secret_key_here
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN_DAYS=7

# Cookies
COOKIE_SECURE=false  # true en producción con HTTPS
COOKIE_SAME_SITE=lax

# CORS
CLIENT_URL=http://localhost:5173
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:3000/api
```

## 🧪 Testing

### Backend
```bash
cd backend
npm test
```

## 📖 Documentación de API

Cuando el backend está corriendo, accede a la documentación de Swagger:
- http://localhost:3000/api-docs

## 🔗 Endpoints principales

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/refresh` - Refrescar token
- `POST /api/auth/logout` - Cerrar sesión actual
- `POST /api/auth/logout-all` - Cerrar todas las sesiones

### Usuarios
- `GET /api/users` - Listar usuarios (requiere autenticación)
- `GET /api/users/:id` - Obtener usuario específico

## Contribución

Para contribuir al proyecto:

1. Crea una rama para tu feature (`git checkout -b feature/amazing-feature`)
2. Commit tus cambios (`git commit -m 'Add amazing feature'`)
3. Push a la rama (`git push origin feature/amazing-feature`)
4. Abre un Pull Request

## Licencia

Este proyecto está bajo la licencia MIT.

## Soporte

Para reportar bugs o sugerir mejoras, abre un issue en el repositorio.

---

**Última actualización**: Marzo 2026

