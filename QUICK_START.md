# 🚀 Quick Start - DulcesMomentos

Guía rápida para ejecutar la aplicación completa en tu máquina local.

## ⚡ 5 Minutos para estar listo

### Paso 1: Backend

```bash
cd backend

# 1. Configurar variables de entorno
cp .env.example .env

# 2. Instalar dependencias
npm install

# 3. Crear BD y ejecutar migraciones
npm run db:migrate

# 4. (Opcional) Cargar datos de prueba
npm run db:seed

# 5. Iniciar servidor
npm run dev
```

✅ Backend corriendo en: `http://localhost:3000`

### Paso 2: Frontend

En **otra terminal**:

```bash
cd frontend

# 1. Configurar variables de entorno
echo "VITE_API_URL=http://localhost:3000/api" > .env.local

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev
```

✅ Frontend corriendo en: `http://localhost:5173`

---

## 🔐 Credenciales de prueba

Si ejecutaste `npm run db:seed` en el backend, puedes usar:

```
Email:    admin@example.com
Password: password123
```

(Las credenciales exactas dependen de tu archivo de seeders)

---

## 📱 Acceder a la aplicación

Abre tu navegador en:

```
http://localhost:5173
```

Deberías ser redirigido automáticamente a `/login` si no estás autenticado.

---

## 🔄 Flujo de prueba

1. **Login**: Ingresa email y contraseña
2. **Dashboard**: Deberías ver el dashboard principal
3. **Sidebar**: El sidebar mostrará tu email en la esquina inferior
4. **Logout**: Haz clic en el avatar → "Cerrar sesión"
5. **Verificación**: Deberías ser redirigido a `/login`

---

## 📖 Documentación completa

- **README principal**: `/README.md`
- **Frontend**: `frontend/README.md`
- **Backend**: `backend/README.md`
- **Resumen de implementación**: `IMPLEMENTATION_SUMMARY.md`

---

## 🐛 Troubleshooting

### Puerto 3000 en uso
```bash
# En backend, cambia el puerto en .env
PORT=3001
```

### Puerto 5173 en uso
```bash
# En frontend, Vite asignará automáticamente otro puerto
# Revisa el output de la terminal
```

### Error de base de datos
```bash
# Asegúrate que MySQL está corriendo
# mysql -u root -p
# CREATE DATABASE dulcesmomentos;
```

### Cookies no se guardan
```bash
# Verifica que axios tiene { withCredentials: true }
# Revisa CORS en backend (CLIENT_URL=http://localhost:5173)
```

---

## ✨ Próximos pasos

Después de verificar que funciona:

1. Explora el código en `frontend/src/`
2. Revisa `IMPLEMENTATION_SUMMARY.md` para entender la arquitectura
3. Lee `frontend/README.md` para agregar nuevas páginas
4. Customiza el diseño con Tailwind CSS

---

## 💡 Tips

- Los tokens expiran cada 15 minutos, pero se refrescan automáticamente
- El sessionStorage se limpia al cerrar la pestaña
- Las cookies httpOnly se manejan automáticamente
- Los logs de Axios estarán en la consola del navegador

---

**¿Necesitas ayuda?** Revisa los READMEs o los comentarios en el código. 🎉

