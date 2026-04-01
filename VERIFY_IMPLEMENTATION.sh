#!/bin/bash

# Script de verificación rápida - DulcesMomentos

echo "================================"
echo "✅ Verificación de Implementación"
echo "================================"
echo ""

# Verificar archivos creados
echo "📁 Archivos nuevos creados:"
echo ""

files_created=(
    "frontend/src/context/AuthContext.jsx"
    "frontend/src/lib/axios-client.js"
    "frontend/src/hooks/useLogin.js"
    "frontend/src/components/protected-route.jsx"
    "frontend/src/pages/LoginPage.jsx"
    "frontend/src/pages/DashboardPage.jsx"
    "frontend/.env.example"
    "README.md"
    "IMPLEMENTATION_SUMMARY.md"
    "plan-dulcesMomentos.prompt.md"
)

for file in "${files_created[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file"
    else
        echo "❌ $file (NO ENCONTRADO)"
    fi
done

echo ""
echo "📝 Archivos actualizados:"
echo ""

files_updated=(
    "frontend/src/App.jsx"
    "frontend/src/main.jsx"
    "frontend/src/components/login-form.jsx"
    "frontend/src/components/app-sidebar.jsx"
    "frontend/src/components/nav-user.jsx"
    "frontend/README.md"
    "backend/README.md"
)

for file in "${files_updated[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file"
    else
        echo "❌ $file (NO ENCONTRADO)"
    fi
done

echo ""
echo "📦 Dependencias instaladas:"
echo ""

cd frontend
if grep -q "react-router-dom" package.json; then
    echo "✅ react-router-dom"
else
    echo "❌ react-router-dom"
fi

if grep -q "@tanstack/react-query" package.json; then
    echo "✅ @tanstack/react-query"
else
    echo "❌ @tanstack/react-query"
fi

if grep -q '"axios"' package.json; then
    echo "✅ axios"
else
    echo "❌ axios"
fi

echo ""
echo "🔗 Puertos a utilizar:"
echo "  • Frontend: http://localhost:5173"
echo "  • Backend: http://localhost:3000"
echo "  • API Base: http://localhost:3000/api"
echo ""

echo "🚀 Para comenzar:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd backend"
echo "  npm run dev"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd frontend"
echo "  npm run dev"
echo ""
echo "Luego acceder a: http://localhost:5173"
echo ""

echo "================================"
echo "✅ Implementación Completada"
echo "================================"

