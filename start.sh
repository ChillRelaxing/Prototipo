#!/bin/bash

echo "========================================="
echo "   SmartStore - Iniciando Sistema"
echo "========================================="
echo ""

echo "[1/2] Iniciando Backend (Puerto 3000)..."
cd backend
gnome-terminal -- bash -c "npm run dev; exec bash" 2>/dev/null || \
osascript -e 'tell app "Terminal" to do script "cd '"$PWD"' && npm run dev"' 2>/dev/null || \
xterm -e "npm run dev" &

sleep 2
cd ..

echo "[2/2] Iniciando Frontend (Puerto 5173)..."
cd frontend
gnome-terminal -- bash -c "npm run dev; exec bash" 2>/dev/null || \
osascript -e 'tell app "Terminal" to do script "cd '"$PWD"' && npm run dev"' 2>/dev/null || \
xterm -e "npm run dev" &

cd ..

echo ""
echo "========================================="
echo "   Sistema iniciado correctamente!"
echo "========================================="
echo ""
echo "Backend:  http://localhost:3000"
echo "Frontend: http://localhost:5173"
echo ""
