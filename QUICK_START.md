# ⚡ Guía de Inicio Rápido - SmartStore

Esta guía te ayudará a tener el sistema funcionando en **10 minutos**.

---

## ✅ Checklist Previo

Antes de comenzar, asegúrate de tener:

- [ ] Node.js 18+ instalado
- [ ] PostgreSQL 14+ instalado y corriendo
- [ ] Editor de código (VS Code recomendado)
- [ ] Terminal (PowerShell, CMD, o Git Bash en Windows)

---

## 🚀 Pasos de Instalación

### **1️⃣ Descargar el Proyecto** (30 segundos)

```bash
# Si tienes Git
git clone <url-repositorio>
cd Prototipo

# Si descargaste ZIP
# Descomprime y abre la carpeta Prototipo en tu terminal
```

### **2️⃣ Configurar Base de Datos** (2 minutos)

Abre **pgAdmin** o la terminal de PostgreSQL:

```bash
# Opción A: Terminal PostgreSQL
psql -U postgres

# Crear base de datos
CREATE DATABASE smartstore;

# Conectar a la base
\c smartstore

# Ejecutar el script (reemplaza la ruta)
\i 'C:/ruta/completa/DB_Leo.sql'

# Salir
\q
```

**Opción B: pgAdmin**
1. Abre pgAdmin
2. Click derecho en "Databases" → Create → Database
3. Nombre: `smartstore`
4. Clic derecho en `smartstore` → Query Tool
5. Abre el archivo `DB_Leo.sql` y ejecuta (F5)

### **3️⃣ Configurar Backend** (3 minutos)

```bash
# Ir a la carpeta backend
cd backend

# Instalar dependencias
npm install

# Copiar archivo de ejemplo
copy .env.example .env    # Windows
cp .env.example .env      # Mac/Linux

# Editar .env con tus credenciales
# Abre backend/.env en tu editor y cambia:
# DB_PASSWORD=tu_contraseña_real
```

**Archivo `.env`:**
```env
DB_USER=postgres
DB_HOST=localhost
DB_NAME=smartstore
DB_PASSWORD=TU_CONTRASEÑA_AQUI
DB_PORT=5432
PORT=3000
```

### **4️⃣ Configurar Frontend** (2 minutos)

```bash
# Ir a la carpeta frontend (abre NUEVA terminal)
cd frontend

# Instalar dependencias
npm install
```

### **5️⃣ Iniciar el Sistema** (1 minuto)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Deberías ver:
```
🚀 Servidor SmartStore corriendo en el puerto 3000
✅ Conexión exitosa a PostgreSQL
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Deberías ver:
```
VITE v7.2.4  ready in XXX ms
➜  Local:   http://localhost:5173/
```

### **6️⃣ Abrir el Navegador** (10 segundos)

1. Abre tu navegador
2. Ve a: **http://localhost:5173**
3. Verás la pantalla de login

---

## 🎯 Primer Uso

### **Crear tu Primera Cuenta**

1. Haz clic en **"¿No tienes cuenta? Regístrate"**
2. Completa el formulario:
   - **Nombre del Negocio:** Mi Tienda
   - **Email:** admin@mitienda.com
   - **Contraseña:** 123456
   - **Plan:** Básico
3. Haz clic en **"Registrarse"**

### **Iniciar Sesión**

1. Email: `admin@mitienda.com`
2. Contraseña: `123456`
3. Haz clic en **"Ingresar"**

### **Agregar tu Primer Producto**

1. Ve a **"📦 Inventario"**
2. Completa el formulario:
   - **Nombre:** Coca Cola 600ml
   - **Descripción:** Refresco de cola
   - **Precio Venta:** 25.00
   - **Costo Compra:** 15.00
   - **Stock Actual:** 50
   - **Stock Mínimo:** 10
3. Haz clic en **"➕ Agregar Producto"**

### **Hacer tu Primera Venta**

1. Ve a **"💰 Ventas"**
2. Busca el producto en la lista
3. Haz clic en **"➕ Agregar al carrito"**
4. Ajusta la cantidad si es necesario
5. Selecciona método de pago: **Efectivo**
6. Haz clic en **"💳 Procesar Venta"**

### **Ver tus Reportes**

1. Ve a **"📊 Reportes"**
2. Visualiza las estadísticas
3. Explora los gráficos interactivos
4. Haz clic en **"📄 Exportar PDF"** para descargar el reporte

---

## 🛑 Si Algo No Funciona

### **Error: No se conecta a la base de datos**

```bash
# Verifica que PostgreSQL esté corriendo
# Windows: services.msc → Busca "PostgreSQL"
# Mac: brew services list
# Linux: sudo systemctl status postgresql

# Verifica las credenciales en backend/.env
```

### **Error: Puerto 3000 ya en uso**

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### **Error: Cannot find module**

```bash
# Reinstalar dependencias
cd backend
rm -rf node_modules
npm install

cd ../frontend
rm -rf node_modules
npm install
```

### **Error: PDF no se descarga**

Ya está corregido en la última versión. Si persiste:
```bash
cd frontend
npm install jspdf jspdf-autotable
```

---

## 📞 Ayuda Adicional

Si tienes problemas:

1. Lee el **README.md** completo en la raíz del proyecto
2. Verifica la sección **Troubleshooting**
3. Revisa que todos los pasos anteriores se completaron correctamente

---

## ✨ ¡Listo!

Tu sistema SmartStore está funcionando. Ahora puedes:

- ✅ Gestionar tu inventario
- ✅ Registrar ventas
- ✅ Ver reportes con gráficos
- ✅ Exportar a PDF
- ✅ Cambiar entre modo claro/oscuro

---

## 🎓 Próximos Pasos

Una vez que domines lo básico:

1. Explora el código en `backend/src/` y `frontend/src/`
2. Lee la documentación de la API en `backend/README.md`
3. Personaliza los colores y estilos
4. Agrega nuevas funcionalidades

---

**¡Feliz desarrollo! 🚀**
