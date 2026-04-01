# 🧪 Checklist de Testing - DulcesMomentos

Guía paso a paso para verificar que todo funciona correctamente.

## ✅ Pre-requisitos

- [ ] MySQL 8+ corriendo
- [ ] Node.js 20+ instalado
- [ ] npm o yarn disponible

## 🔧 Setup Inicial

### Backend Setup
```bash
cd backend

# 1. Copiar .env.example a .env
[ ] cp .env.example .env

# 2. Verificar variables en .env
[ ] Verificar DB_NAME=dulcesmomentos
[ ] Verificar DB_USER y DB_PASSWORD correctos
[ ] Verificar COOKIE_SECURE=false (desarrollo)
[ ] Verificar CLIENT_URL=http://localhost:5173

# 3. Instalar dependencias (si no lo has hecho)
[ ] npm install

# 4. Crear base de datos
[ ] mysql -u root -p
[ ] CREATE DATABASE dulcesmomentos;

# 5. Ejecutar migraciones
[ ] npm run db:migrate

# 6. Cargar seeders (obtener credenciales de prueba)
[ ] npm run db:seed
```

### Frontend Setup
```bash
cd frontend

# 1. Crear .env.local
[ ] echo "VITE_API_URL=http://localhost:3000/api" > .env.local

# 2. Instalar dependencias (si no lo has hecho)
[ ] npm install

# 3. Verificar estructura de carpetas
[ ] test -d src/context && echo "✅ context existe"
[ ] test -d src/hooks && echo "✅ hooks existe"
[ ] test -d src/pages && echo "✅ pages existe"
[ ] test -d src/lib && echo "✅ lib existe"
```

## 🚀 Test 1: Compilación

### Backend
```bash
[ ] npm run build  (si existe script)
[ ] Verificar que no hay errores
```

### Frontend
```bash
cd frontend
[ ] npm run build
[ ] Resultado: ✅ Sin errores (ya verificado)
[ ] Verificar carpeta dist/ se crea
```

## 🏃 Test 2: Ejecución

### Terminal 1: Backend
```bash
cd backend
[ ] npm run dev
[ ] Verificar: "listening on port 3000"
[ ] Verificar: Health check GET http://localhost:3000/api/health
[ ] Resultado esperado: { "status": "ok" }
```

### Terminal 2: Frontend
```bash
cd frontend
[ ] npm run dev
[ ] Verificar: "VITE v8.0.1 ready in 1234 ms"
[ ] Verificar: http://localhost:5173 disponible
```

## 🔐 Test 3: Flujo de Login

En navegador (http://localhost:5173):

```
[ ] Se muestra página de login
[ ] Campo email visible
[ ] Campo password visible
[ ] Botón "Iniciar sesión" visible
[ ] Ingresar email: admin@example.com
[ ] Ingresar password: password123
[ ] Hacer clic en botón
[ ] Verificar: Pantalla de carga (spinner)
[ ] Verificar: Redirección a /dashboard
[ ] Verificar: NO hay errores en consola
```

## 🎨 Test 4: Dashboard

Una vez en el dashboard:

```
[ ] Sidebar visible en la izquierda
[ ] Breadcrumb muestra "Dashboard > Inicio"
[ ] Avatar del usuario visible (esquina inferior izquierda)
[ ] Email del usuario mostrado correctamente
[ ] Contenido principal muestra placeholders
[ ] Botón hamburguesa (toggle sidebar) funciona
```

## 💾 Test 5: sessionStorage

En DevTools (F12) → Application → Session Storage:

```
[ ] sessionStorage tiene clave: accessToken
[ ] sessionStorage tiene clave: user
[ ] user contiene: { id, email, roles, permissions }
[ ] accessToken no está vacío
```

## 🍪 Test 6: Cookies

En DevTools (F12) → Application → Cookies → http://localhost:5173:

```
[ ] Existe cookie: refreshToken
[ ] Atributo httpOnly: activado (✓)
[ ] Atributo secure: desactivado (desarrollo)
[ ] Atributo sameSite: lax
[ ] path: /api/auth
```

## 🔄 Test 7: Logout

```
[ ] Hacer clic en avatar (esquina inferior izquierda)
[ ] Hacer clic en "Cerrar sesión"
[ ] Verificar: POST /api/auth/logout se envía
[ ] Verificar: Redirección a /login
[ ] Verificar: sessionStorage limpiado
[ ] Verificar: Cookie refreshToken eliminada
```

## 🔑 Test 8: Login nuevamente

```
[ ] Estar en /login
[ ] Ingresar credenciales nuevamente
[ ] Verificar: Redirección a /dashboard
[ ] Verificar: sessionStorage se repobla
[ ] Verificar: Cookie se restablece
```

## 🛡️ Test 9: Rutas Protegidas

```bash
# En consola del navegador, mientras está en login:
[ ] window.location = "http://localhost:5173/dashboard"
[ ] Verificar: Se redirige automáticamente a /login
[ ] Verificar: AuthContext tiene isAuthenticated=false

# Después de login:
[ ] window.location = "http://localhost:5173/login"
[ ] Verificar: Se redirige automáticamente a /dashboard
[ ] Verificar: AuthContext tiene isAuthenticated=true
```

## ⏰ Test 10: Refresh Automático (Opcional)

Este test requiere manipulación de tokens:

```bash
# Método 1: Simular expiración
[ ] Abrir DevTools → Console
[ ] sessionStorage.clear()
[ ] Intentar hacer click en algo que dispare una petición
[ ] Verificar: Redirección a /login (sesión inválida)

# Método 2: Usar refreshToken
[ ] POST http://localhost:3000/api/auth/refresh
[ ] Verificar: Retorna nuevo accessToken
[ ] Verificar: Cookie refreshToken se renueva
```

## 🌐 Test 11: CORS

```bash
# Verificar que CORS funciona correctamente:
[ ] Frontend en http://localhost:5173
[ ] Backend en http://localhost:3000
[ ] Requests cross-origin sin errores
[ ] Cookies se incluyen automáticamente
```

## 🐛 Test 12: Error Handling

### Test 401 - Token Expirado
```bash
[ ] Ir a DevTools → Network
[ ] Modificar Authorization header manualmente
[ ] Hacer un request
[ ] Verificar: POST /api/auth/refresh se dispara automáticamente
[ ] Verificar: Token se refresca
[ ] Verificar: Request original se reintenta
```

### Test 403 - Permisos Insuficientes
```bash
# Esto dependerá de los permisos del usuario
[ ] Intentar acceder a un endpoint restringido
[ ] Verificar: Error 403 se muestra apropiadamente
[ ] Verificar: Toast de error aparece
```

### Test 404 - Ruta no existe
```bash
[ ] Ir a http://localhost:5173/no-existe
[ ] Verificar: Página se renderiza sin errores
[ ] Verificar: No redirige (a menos que esté protegida)
```

## 📱 Test 13: Responsive Design

```
[ ] Abrir DevTools → Toggle device toolbar
[ ] Probar en móvil (375px)
[ ] Verificar: Sidebar se convierte en drawer
[ ] Verificar: Contenido es legible
[ ] Probar en tablet (768px)
[ ] Verificar: Layout se adapta correctamente
```

## 🔍 Test 14: Console Check

En DevTools → Console:

```
[ ] No hay errores rojos
[ ] No hay warnings críticos
[ ] AuthContext se inicializa correctamente
[ ] No hay logs de axios no manejados
```

## 📊 Test 15: Network Check

En DevTools → Network:

```
[ ] GET /api/health → 200
[ ] POST /api/auth/login → 200 (después de login)
[ ] GET /api/users → 200 (si endpoint existe)
[ ] POST /api/auth/logout → 200 (después de logout)
[ ] POST /api/auth/refresh → 200 (durante refresh)
```

## ✅ Checklist Final

```
[ ] Compilación sin errores
[ ] Backend corre sin problemas
[ ] Frontend corre sin problemas
[ ] Login funciona
[ ] Dashboard accesible
[ ] Logout funciona
[ ] sessionStorage se maneja correctamente
[ ] Cookies httpOnly se mantienen
[ ] Rutas protegidas funcionan
[ ] CORS configurado correctamente
[ ] Error handling apropiado
[ ] No hay console errors
```

## 🎯 Resultado

Si todos los tests pasan:

✅ **IMPLEMENTACIÓN EXITOSA**

El sistema está listo para:
- Desarrollo local
- Testing adicional
- Deployment a staging
- Deployment a producción

---

## 🆘 Si algo falla

### Backend no inicia
```bash
[ ] Verificar MySQL está corriendo
[ ] Verificar puerto 3000 está disponible
[ ] Verificar .env variables correctas
[ ] Revisar logs: npm run dev
```

### Frontend no inicia
```bash
[ ] Verificar node_modules existe
[ ] Ejecutar: npm install nuevamente
[ ] Verificar puerto 5173 disponible
[ ] Revisar logs en terminal
```

### Login no funciona
```bash
[ ] Verificar credenciales en DB
[ ] Ejecutar: npm run db:seed nuevamente
[ ] Verificar .env.local en frontend
[ ] Revisar Network tab en DevTools
```

### CORS error
```bash
[ ] Verificar CLIENT_URL en backend .env
[ ] Verificar withCredentials: true en axios
[ ] Revisar headers en request
```

---

## 📞 Contacto / Soporte

Para más información revisa:
- `QUICK_START.md` - Guía rápida
- `README.md` - Documentación general
- `frontend/README.md` - Frontend específico
- `backend/README.md` - Backend específico
- `IMPLEMENTATION_SUMMARY.md` - Detalles técnicos

---

**Fecha de testing:** Marzo 31, 2026  
**Estado esperado:** Todos los tests PASS ✅

