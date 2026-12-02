@echo off
echo 🚀 Iniciando proceso de carga, sincronizacion y despliegue...

echo [1/3] Anadiendo cambios a Git...
git add .

echo [2/3] Creando commit local...
git commit -m "Actualizacion automatica: %DATE% %TIME%"

echo [3/3] Subiendo a GitHub y desplegando en Firebase...
git push origin main
npx firebase deploy

echo ✅ ¡Proceso completado con exito!
pause
