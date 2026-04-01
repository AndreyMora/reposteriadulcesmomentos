# Backend - DulcesMomentos

API REST con Express + Sequelize (MySQL), arquitectura MVC + capa de repositorios, autenticación JWT y RBAC (`resource.action`).

## Requisitos

- Node.js 20+
- MySQL 8+
- npm

## Configuración

### 1. Variables de entorno

Copia y configura el archivo `.env`:

```bash
cp .env.example .env
```

Variables disponibles:

```env
# Servidor
NODE_ENV=development
PORT=3000

# Base de datos MySQL
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=dulcesmomentos
DB_USER=root
DB_PASSWORD=

# JWT - Tokens de acceso
JWT_ACCESS_SECRET=your_secret_key_aqui_cambia_en_produccion
JWT_ACCESS_EXPIRES_IN=15m

# JWT - Refresh tokens
JWT_REFRESH_SECRET=your_refresh_secret_aqui_cambia_en_produccion
JWT_REFRESH_EXPIRES_IN_DAYS=7

# Configuración de cookies httpOnly
COOKIE_SECURE=false  # true en producción (requiere HTTPS)
COOKIE_SAME_SITE=lax # lax o strict, strict más seguro pero menos compatible

# CORS - origen permitido del frontend
CLIENT_URL=http://localhost:5173
```
Para generar los secret usar el comando `openssl rand -hex 32` (en linux) o generar una donde consideren.

### 2. Instalar dependencias

```bash
npm install
```

### 3. Preparar base de datos

```bash
# Crear base de datos en MySQL
# mysql -u root -p
# mysql> CREATE DATABASE dulcesmomentos;

# Ejecutar migraciones
npm run db:migrate

# (Opcional) Cargar datos de prueba
npm run db:seed
```

## Ejecución

### Modo desarrollo (con nodemon)

```bash
npm run dev
```

### Modo producción

```bash
npm run start
```

## Testing

```bash
npm run test
```

## Health Check

```bash
GET /api/health
```

Respuesta: `{ "status": "ok" }`

## Flujo de Autenticación

### 1. Login - `POST /api/auth/login`

**Request:**
```json
{
  "email": "usuario@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "tokenType": "Bearer",
  "expiresIn": "15m",
  "sessionId": "uuid-de-sesion",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "usuario@example.com",
    "roles": ["user"],
    "permissions": ["users.read"]
  }
}
```

**Cookies establecidas:**
- `refreshToken` (httpOnly, secure, sameSite)

---

### 2. Refresh Token - `POST /api/auth/refresh`

**Request:**
```bash
# El refreshToken viene automáticamente en la cookie
POST /api/auth/refresh
```

**Response (200):**
```json
{
  "accessToken": "nuevo-token-jwt...",
  "tokenType": "Bearer",
  "expiresIn": "15m",
  "sessionId": "misma-sesion",
  "refreshToken": "nuevo-refresh-token...",
  "user": { /* ... */ }
}
```

**Cookies actualizadas:**
- `refreshToken` renovado con nueva duración

---

### 3. Logout - `POST /api/auth/logout`

**Request:**
```bash
# El refreshToken viene automáticamente en la cookie
POST /api/auth/logout
```

**Response (200):**
```json
{
  "message": "Sesión cerrada correctamente"
}
```

**Cookies eliminadas:**
- `refreshToken` limpiado (maxAge = 0)

---

### 4. Logout All - `POST /api/auth/logout-all`

Requiere autenticación (header Authorization).

```bash
Authorization: Bearer <accessToken>
POST /api/auth/logout-all
```

Revoca **todas las sesiones** del usuario autenticado.

---

## Autenticación de Endpoints Protegidos

Para acceder a endpoints que requieren autenticación, incluir el header:

```bash
Authorization: Bearer <accessToken>
```

**Ejemplo:**
```bash
curl -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  http://localhost:3000/api/users
```

**Errores:**
- `401 Unauthorized` - Sin token o token inválido
- `403 Forbidden` - Sin permisos suficientes

---

## Ciclo de vida del Token

```
T0: Usuario hace login
├─ accessToken: válido 15 minutos
├─ refreshToken: válido 7 días (en httpOnly cookie)
└─ sessionId: identificador único de la sesión/dispositivo

T15m: accessToken expira
├─ Interceptor detecta 401
├─ POST /api/auth/refresh (cookie incluye refreshToken)
├─ Recibe nuevo accessToken
└─ Reintenta request original

T7d: refreshToken expira
├─ POST /api/auth/refresh falla
├─ Usuario debe hacer login nuevamente
└─ Redirige a /login

Logout:
├─ POST /api/auth/logout revoca sesión
├─ refreshToken hash se elimina de BD
└─ Cliente limpia tokens y cookies
```

---

## Notas de Seguridad

### 1. **Refresh Token en httpOnly Cookie**
- ✅ No accesible desde JavaScript (protege contra XSS)
- ✅ Se envía automáticamente con requests al mismo dominio
- ✅ Almacenado hasheado (SHA256) en base de datos

### 2. **Access Token en JSON body**
- ✅ Token corta duración (15 minutos)
- ✅ Se almacena en memoria/sessionStorage del frontend
- ✅ Se envía en header `Authorization: Bearer`

### 3. **CSRF Protection**
- ✅ `sameSite=lax` previene envío en contextos cross-site
- ✅ CORS configurado con `credentials: true` y origen permitido
- ✅ Verificación de Origin/Referer en endpoints sensibles

### 4. **Session Tracking**
- ✅ Cada refresh token registra: userAgent, ipAddress, sessionId
- ✅ Detección de reuso de tokens revocados
- ✅ Revocación automática de toda la sesión si se detecta ataque

### 5. **Environment Variables**
- ⚠️ Cambiar `JWT_ACCESS_SECRET` y `JWT_REFRESH_SECRET` en producción
- ⚠️ Establecer `COOKIE_SECURE=true` en producción (requiere HTTPS)
- ⚠️ Configurar `CLIENT_URL` con URL real del frontend

---

## Estructura del Proyecto

```
src/
├── app.js                 # Configuración de Express
├── server.js              # Punto de entrada
├── config/
│   ├── database.js        # Configuración de Sequelize
│   ├── env.js             # Variables de entorno
│   └── swagger.js         # Configuración de Swagger/OpenAPI
├── database/
│   ├── migrations/        # Cambios de BD con Sequelize
│   ├── models/            # Modelos Sequelize
│   └── seeders/           # Datos de prueba
├── middlewares/
│   ├── authenticate.js    # Valida JWT en header
│   ├── authorize.js       # Verifica permisos (RBAC)
│   └── error-handler.js   # Manejo de errores
├── modules/
│   ├── auth/              # Autenticación y tokens
│   └── users/             # Gestión de usuarios
├── routes/
│   └── index.js           # Enrutador principal
└── utils/
    ├── http-error.js      # Clase para errores HTTP
    └── jwt.js             # Funciones JWT
```

---

## 🚦 Endpoints Principales

### Autenticación
| Método | Endpoint | Auth | Descripción |
|--------|----------|------|-------------|
| `POST` | `/api/auth/login` | ❌ | Iniciar sesión |
| `POST` | `/api/auth/refresh` | ❌ | Refrescar token |
| `POST` | `/api/auth/logout` | ❌ | Cerrar sesión actual |
| `POST` | `/api/auth/logout-all` | ✅ | Cerrar todas las sesiones |

### Usuarios
| Método | Endpoint | Auth | Permisos |
|--------|----------|------|----------|
| `GET` | `/api/users` | ✅ | `users.read` |
| `GET` | `/api/users/:id` | ✅ | `users.read` |
| `POST` | `/api/users` | ✅ | `users.create` |
| `PUT` | `/api/users/:id` | ✅ | `users.update` |
| `DELETE` | `/api/users/:id` | ✅ | `users.delete` |

---

## Documentación de API

Acceder a Swagger UI en desarrollo:

```
http://localhost:3000/api-docs
```

---

## RBAC - Control de Acceso Basado en Roles

### Convención de Permisos
```
<recurso>.<acción>

Ejemplos:
- users.read       # Leer usuarios
- users.create     # Crear usuarios
- users.update     # Actualizar usuarios
- users.delete     # Eliminar usuarios
- orders.read      # Leer órdenes
- orders.create    # Crear órdenes
```

### Uso en Endpoints

```javascript
// Middleware de autorización
router.get('/users', 
  authenticate, 
  authorize('users.read'),
  userController.getAll
)
```

### Overrides Especiales

Algunos endpoints permiten acceso aunque no tengas todos los permisos:
- Lectura de perfil propio: sin `users.read`
- Cambio de contraseña propio: sin `users.update`

---

## Debugging

### Ver logs de queries SQL
```javascript
// En database.js durante desarrollo
logging: console.log
```

### Verificar tokens JWT
```bash
# En https://jwt.io, pegar accessToken para inspeccionar payload
```

### Testing de endpoints
```bash
# Usar Swagger UI o Postman/Insomnia
# Postman: Settings → Cookies → permitir manejo de cookies
```

---

## Deployment

### Preparar para producción

1. **Variables de entorno:**
```env
NODE_ENV=production
COOKIE_SECURE=true          # Requiere HTTPS
COOKIE_SAME_SITE=strict     # Más restrictivo
JWT_ACCESS_SECRET=<generar-secret-fuerte>
JWT_REFRESH_SECRET=<generar-secret-fuerte>
CLIENT_URL=https://tudominio.com
```

2. **Base de datos:**
```bash
npm run db:migrate
# NO ejecutar seeders en producción
```

3. **Build y start:**
```bash
npm start
```

### Con Docker (ejemplo)

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY src ./src
EXPOSE 3000
CMD ["npm", "start"]
```

---

## Notas Finales

- El sistema es stateless: cada request se valida independientemente
- Los refresh tokens se rotan en cada uso (seguridad adicional)
- La base de datos es la fuente de verdad para sesiones
- Compatible con múltiples dispositivos/sesiones por usuario

---

**Última actualización:** Marzo 2026



