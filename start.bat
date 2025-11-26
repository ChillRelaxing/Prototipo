@echo off
echo =========================================
echo    SmartStore - Iniciando Sistema
echo =========================================
echo.

echo [1/2] Iniciando Backend (Puerto 3000)...
start "SmartStore Backend" cmd /k "cd backend && npm run dev"
timeout /t 3 >nul

echo [2/2] Iniciando Frontend (Puerto 5173)...
start "SmartStore Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo =========================================
echo    Sistema iniciado correctamente!
echo =========================================
echo.
echo Backend:  http://localhost:3000
echo Frontend: http://localhost:5173
echo.
echo Presiona cualquier tecla para salir...
pause >nul
