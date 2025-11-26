# 🛒 SmartStore - Sistema de Gestión Empresarial

Sistema web multi-tenant para la gestión integral de pequeños negocios, con control de inventarios, registro de ventas, reportes analíticos con gráficos interactivos y administración de usuarios.

---

## 🚀 Inicio Rápido

**¿Primera vez aquí?** Lee **[QUICK_START.md](QUICK_START.md)** para instalar en 10 minutos.

**¿Necesitas documentación específica?** Consulta **[DOCUMENTACION.md](DOCUMENTACION.md)** - Índice completo.

**¿Tienes problemas?** Revisa **[FAQ.md](FAQ.md)** - Preguntas frecuentes y soluciones.

---

## 📚 Documentación Disponible

| Documento | Descripción | Para quién |
|-----------|-------------|------------|
| **[QUICK_START.md](QUICK_START.md)** | Instalación en 10 minutos | Nuevos desarrolladores |
| **[README.md](README.md)** | Este archivo - Documentación completa | Todos |
| **[DOCUMENTACION.md](DOCUMENTACION.md)** | Índice de toda la documentación | Navegación |
| **[FAQ.md](FAQ.md)** | Preguntas frecuentes y troubleshooting | Resolución de problemas |
| **[REPORTES_VISUALES.md](REPORTES_VISUALES.md)** | Gráficos y exportación PDF | Funcionalidad específica |
| **[backend/README.md](backend/README.md)** | API y configuración backend | Desarrolladores backend |
| **[frontend/README.md](frontend/README.md)** | Componentes y configuración frontend | Desarrolladores frontend |

---

## 📋 Tabla de Contenidos

- [Características Principales](#-características-principales)
- [Tecnologías Utilizadas](#️-tecnologías-utilizadas)
- [Arquitectura del Sistema](#-arquitectura-del-sistema)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación y Configuración](#-instalación-y-configuración)
- [Ejecutar el Proyecto](#-ejecutar-el-proyecto)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Uso del Sistema](#-uso-del-sistema)
- [API Endpoints](#-api-endpoints)
- [Capturas de Pantalla](#-capturas-de-pantalla)
- [Troubleshooting](#-troubleshooting)
- [Contribuir](#-contribuir)

---

## ✨ Características Principales

### 📦 **Gestión de Inventario**
- CRUD completo de productos
- Control de stock en tiempo real
- Alertas de stock bajo (< 10 unidades)
- Registro de precio de venta y costo de compra

### 💰 **Punto de Venta (POS)**
- Carrito de compras interactivo
- Múltiples métodos de pago (Efectivo, Tarjeta, Transferencia)
- Cálculo automático de totales
- Descuento de inventario automático

### 📊 **Reportes y Análisis**
- **Gráficos interactivos** con Chart.js:
  - Ventas diarias (gráfico de barras)
  - Distribución por métodos de pago (gráfico circular)
  - Stock por producto (Top 10)
- **Filtros por rango de fechas**
- **Exportación a PDF** con:
  - Resumen general de estadísticas
  - Historial completo de ventas
  - Alerta de productos con stock crítico
- Tarjetas de KPIs (Total productos, stock, valor inventario, ventas)

### 👥 **Gestión de Usuarios**
- CRUD completo de usuarios (dueños de tiendas)
- Autenticación con email y contraseña
- Planes de suscripción (Básico, Intermedio, Avanzado)
- Multi-tenancy (cada usuario ve solo sus datos)

### 🌓 **Interfaz de Usuario**
- Diseño minimalista con colores cálidos (beige, marrón)
- **Modo oscuro/claro** con toggle
- Responsive design
- Navegación intuitiva entre módulos

---

## 🛠️ Tecnologías Utilizadas

### **Frontend**
| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| React | 19.2.0 | Framework UI |
| Vite | 7.2.4 | Build tool y dev server |
| Axios | 1.13.2 | Cliente HTTP |
| Chart.js | 4.5.1 | Gráficos interactivos |
| react-chartjs-2 | 5.3.1 | Integración React + Chart.js |
| jsPDF | 3.0.4 | Generación de PDFs |
| jspdf-autotable | 5.0.2 | Tablas en PDF |

### **Backend**
| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| Node.js | 18+ | Runtime JavaScript |
| Express | 5.1.0 | Framework web |
| PostgreSQL | 14+ | Base de datos relacional |
| pg | 8.16.3 | Driver PostgreSQL |
| dotenv | 17.2.3 | Variables de entorno |
| CORS | 2.8.5 | Control de acceso HTTP |
| Nodemon | 3.1.11 | Auto-reload en desarrollo |

---

## 🏗️ Arquitectura del Sistema

```
┌─────────────────┐      HTTP/REST      ┌─────────────────┐      SQL      ┌─────────────────┐
│                 │ ◄─────────────────► │                 │ ◄───────────► │                 │
│  React Frontend │     JSON (Axios)    │  Express API    │   pg Pool     │   PostgreSQL    │
│  (Port 5174)    │                     │  (Port 3000)    │               │   Database      │
│                 │                     │                 │               │                 │
└─────────────────┘                     └─────────────────┘               └─────────────────┘
      │                                         │                                  │
      │ Components:                             │ Controllers:                     │ Tables:
      │ • App.jsx                               │ • userController.js              │ • usuarios
      │ • InventoryPage.jsx                     │ • productController.js           │ • productos
      │ • SalesPage.jsx                         │ • saleController.js              │ • ventas
      │ • ReportsPage.jsx                       │                                  │ • detalle_ventas
      │ • UsersPage.jsx                         │ Routes:                          │
      │ • ProductForm.jsx                       │ • /api/usuarios                  │
      │                                         │ • /api/productos                 │
      │ Services:                               │ • /api/ventas                    │
      │ • api.js (Axios config)                 │                                  │
      │                                         │ Config:                          │
      │ State Management:                       │ • db.js (Pool)                   │
      │ • useState hooks                        │ • .env (credentials)             │
      │ • useEffect hooks                       │                                  │
      └─────────────────────────────────────────┴──────────────────────────────────┘
```

**Flujo de datos:**
1. Usuario interactúa con React components
2. Axios hace peticiones HTTP al backend
3. Express routes direccionan a controllers
4. Controllers ejecutan queries SQL con pg Pool
5. PostgreSQL procesa y retorna datos
6. Backend envía respuesta JSON al frontend
7. React actualiza la UI con los datos

---

## 📦 Requisitos Previos

Antes de instalar, asegúrate de tener instalado en tu PC:

### **1. Node.js y npm**
- **Versión mínima:** Node.js 18.x o superior
- **Descargar:** [https://nodejs.org/](https://nodejs.org/)
- **Verificar instalación:**
  ```bash
  node --version    # Debe mostrar v18.x o superior
  npm --version     # Debe mostrar 9.x o superior
  ```

### **2. PostgreSQL**
- **Versión mínima:** PostgreSQL 14.x o superior
- **Descargar:** [https://www.postgresql.org/download/](https://www.postgresql.org/download/)
- **Verificar instalación:**
  ```bash
  psql --version    # Debe mostrar PostgreSQL 14.x o superior
  ```

### **3. Git (Opcional)**
- Para clonar el repositorio
- **Descargar:** [https://git-scm.com/](https://git-scm.com/)

### **4. Editor de Código (Recomendado)**
- Visual Studio Code: [https://code.visualstudio.com/](https://code.visualstudio.com/)

---

## 🚀 Instalación y Configuración

### **Paso 1: Clonar o Descargar el Proyecto**

```bash
# Opción A: Con Git
git clone <url-del-repositorio>
cd Prototipo

# Opción B: Descargar ZIP
# Descarga el ZIP, descomprime y navega a la carpeta Prototipo
```

### **Paso 2: Configurar la Base de Datos**

#### 2.1. Crear la Base de Datos

Abre **pgAdmin** o la terminal de PostgreSQL:

```bash
# Conectarse a PostgreSQL
psql -U postgres

# Crear la base de datos
CREATE DATABASE smartstore;

# Conectarse a la base de datos
\c smartstore
```

#### 2.2. Ejecutar el Script SQL

Desde la terminal de PostgreSQL:

```bash
# Opción 1: Desde psql
\i 'C:/ruta/completa/a/DB_Leo.sql'

# Opción 2: Desde línea de comandos
psql -U postgres -d smartstore -f DB_Leo.sql
```

O desde **pgAdmin**:
1. Abre pgAdmin
2. Selecciona la base de datos `smartstore`
3. Ve a Tools → Query Tool
4. Abre el archivo `DB_Leo.sql`
5. Ejecuta el script (F5)

#### 2.3. Verificar las Tablas

```sql
-- En psql o pgAdmin
\dt

-- Deberías ver:
-- usuarios
-- productos
-- ventas
-- detalle_ventas
```

### **Paso 3: Configurar el Backend**

#### 3.1. Instalar Dependencias

```bash
cd backend
npm install
```

Esto instalará:
- express (servidor web)
- pg (driver PostgreSQL)
- cors (control de acceso)
- dotenv (variables de entorno)
- nodemon (auto-reload en dev)

#### 3.2. Crear el Archivo `.env`

Crea un archivo llamado `.env` en la carpeta `backend/` con el siguiente contenido:

```env
# Configuración de la Base de Datos PostgreSQL
DB_USER=postgres
DB_HOST=localhost
DB_NAME=smartstore
DB_PASSWORD=tu_contraseña_de_postgres
DB_PORT=5432

# Puerto del servidor Express
PORT=3000
```

⚠️ **IMPORTANTE:** Reemplaza `tu_contraseña_de_postgres` con tu contraseña real de PostgreSQL.

#### 3.3. Verificar la Conexión

```bash
npm run dev
```

Deberías ver:
```
🚀 Servidor SmartStore corriendo en el puerto 3000
✅ Conexión exitosa a PostgreSQL
```

Si ves errores, verifica:
- Que PostgreSQL esté corriendo
- Que las credenciales en `.env` sean correctas
- Que la base de datos `smartstore` exista

### **Paso 4: Configurar el Frontend**

#### 4.1. Instalar Dependencias

Abre una **nueva terminal** (deja el backend corriendo):

```bash
cd frontend
npm install
```

Esto instalará:
- react (framework UI)
- vite (dev server)
- axios (cliente HTTP)
- chart.js (gráficos)
- jspdf (exportación PDF)
- Y más dependencias...

#### 4.2. Verificar la Configuración de API

El archivo `frontend/src/services/api.js` debe apuntar al backend:

```javascript
const api = axios.create({
  baseURL: 'http://localhost:3000/api'  // ✅ Correcto
});
```

Si tu backend usa otro puerto, cámbialo aquí.

---

## ▶️ Ejecutar el Proyecto

### **Opción 1: Dos Terminales (Recomendado)**

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Servidor corriendo en: `http://localhost:3000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Aplicación corriendo en: `http://localhost:5173` o `http://localhost:5174`

### **Opción 2: Scripts Combinados (Windows)**

Crea un archivo `start.bat` en la raíz del proyecto:

```batch
@echo off
start cmd /k "cd backend && npm run dev"
start cmd /k "cd frontend && npm run dev"
```

Ejecuta: `start.bat`

### **Opción 3: Scripts Combinados (Linux/Mac)**

Crea un archivo `start.sh`:

```bash
#!/bin/bash
(cd backend && npm run dev) &
(cd frontend && npm run dev) &
wait
```

Ejecuta: `chmod +x start.sh && ./start.sh`

---

## 📂 Estructura del Proyecto

```
Prototipo/
│
├── backend/                      # Servidor Express (Node.js)
│   ├── src/
│   │   ├── app.js                # Punto de entrada del servidor
│   │   ├── config/
│   │   │   └── db.js             # Conexión a PostgreSQL
│   │   ├── controllers/          # Lógica de negocio
│   │   │   ├── userController.js
│   │   │   ├── productController.js
│   │   │   └── saleController.js
│   │   ├── models/               # (Opcional) Modelos de datos
│   │   │   ├── Product.js
│   │   │   └── Sale.js
│   │   └── routes/               # Definición de rutas
│   │       ├── userRoutes.js
│   │       ├── productRoutes.js
│   │       └── saleRoutes.js
│   ├── .env                      # Variables de entorno (NO subir a Git)
│   ├── package.json              # Dependencias del backend
│   └── README.md
│
├── frontend/                     # Aplicación React
│   ├── src/
│   │   ├── App.jsx               # Componente principal (navegación, auth)
│   │   ├── main.jsx              # Punto de entrada de React
│   │   ├── components/           # Componentes reutilizables
│   │   │   └── ProductForm.jsx
│   │   ├── pages/                # Páginas/módulos principales
│   │   │   ├── InventoryPage.jsx
│   │   │   ├── SalesPage.jsx
│   │   │   ├── ReportsPage.jsx
│   │   │   ├── UsersPage.jsx
│   │   │   └── RegisterPage.jsx
│   │   ├── services/
│   │   │   └── api.js            # Configuración de Axios
│   │   └── assets/               # Imágenes, íconos, etc.
│   ├── public/                   # Archivos estáticos
│   ├── index.html                # HTML principal
│   ├── package.json              # Dependencias del frontend
│   ├── vite.config.js            # Configuración de Vite
│   └── README.md
│
├── DB_Leo.sql                    # Script de creación de base de datos
├── REPORTES_VISUALES.md          # Documentación de reportes
└── README.md                     # Este archivo
```

---

## 📖 Uso del Sistema

### **1. Registro e Inicio de Sesión**

1. Abre el navegador en `http://localhost:5173`
2. Haz clic en **"¿No tienes cuenta? Regístrate"**
3. Completa el formulario:
   - Nombre del Negocio
   - Email
   - Contraseña
   - Plan de Suscripción (Básico, Intermedio, Avanzado)
4. Haz clic en **"Registrarse"**
5. Inicia sesión con tu email y contraseña

### **2. Gestión de Inventario**

**Agregar Producto:**
1. Ve a **"📦 Inventario"**
2. Completa el formulario:
   - Nombre del producto
   - Descripción
   - Precio de venta
   - Costo de compra
   - Stock actual
   - Stock mínimo
3. Haz clic en **"➕ Agregar Producto"**

**Editar Producto:**
1. Haz clic en **"✏️ Editar"**
2. Modifica los campos necesarios
3. Haz clic en **"💾 Guardar Cambios"**

**Eliminar Producto:**
1. Haz clic en **"🗑️ Eliminar"**
2. Confirma la eliminación

### **3. Realizar Ventas**

1. Ve a **"💰 Ventas"**
2. Busca productos en la lista
3. Haz clic en **"➕ Agregar"** para cada producto
4. Ajusta cantidades en el carrito
5. Selecciona método de pago
6. Haz clic en **"💳 Procesar Venta"**

### **4. Ver Reportes**

1. Ve a **"📊 Reportes"**
2. Visualiza las tarjetas de estadísticas
3. Analiza los gráficos interactivos
4. **Filtrar por fechas:**
   - Selecciona "Desde" y "Hasta"
   - Los datos se actualizan automáticamente
5. **Exportar PDF:**
   - Haz clic en **"📄 Exportar PDF"**
   - El archivo se descarga automáticamente

### **5. Administrar Usuarios**

1. Ve a **"👥 Usuarios"**
2. Ver lista completa de usuarios registrados
3. **Editar usuario:**
   - Haz clic en **"✏️"**
   - Modifica los datos
   - Haz clic en **"💾 Guardar"**
4. **Eliminar usuario:**
   - Haz clic en **"🗑️"**
   - Confirma la eliminación

### **6. Cambiar Tema**

- Haz clic en el botón **🌙** (modo oscuro) o **☀️** (modo claro) en la barra de navegación

---

## 🔌 API Endpoints

### **Usuarios**

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/usuarios/registro` | Registrar nuevo usuario |
| POST | `/api/usuarios/login` | Iniciar sesión |
| GET | `/api/usuarios` | Obtener todos los usuarios |
| GET | `/api/usuarios/:id` | Obtener usuario por ID |
| PUT | `/api/usuarios/:id` | Actualizar usuario |
| DELETE | `/api/usuarios/:id` | Eliminar usuario |

### **Productos**

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/productos?userId={id}` | Obtener productos del usuario |
| POST | `/api/productos` | Crear nuevo producto |
| PUT | `/api/productos/:id` | Actualizar producto |
| DELETE | `/api/productos/:id` | Eliminar producto |

### **Ventas**

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/ventas?userId={id}` | Obtener ventas del usuario |
| POST | `/api/ventas` | Registrar nueva venta |
| GET | `/api/ventas/:id/detalle` | Obtener detalle de venta |

---

## 📸 Capturas de Pantalla

### **Login y Registro**
- Pantalla de autenticación con formulario limpio
- Validación de credenciales

### **Dashboard de Inventario**
- Tabla con todos los productos
- Formulario de creación/edición
- Botones de acción (Editar, Eliminar)

### **Punto de Venta**
- Lista de productos disponibles
- Carrito de compras interactivo
- Cálculo automático de totales

### **Reportes con Gráficos**
- Tarjetas de KPIs
- Gráfico de barras: Ventas diarias
- Gráfico circular: Métodos de pago
- Tabla de historial de ventas
- Modal de detalle de venta

### **Gestión de Usuarios**
- Tabla de usuarios registrados
- Formulario CRUD completo

### **Modo Oscuro**
- Todos los módulos soportan tema oscuro
- Transición suave entre temas

---

## 🐛 Troubleshooting

### **Problema 1: Error de conexión a la base de datos**

```
❌ Error de conexión { ConnectionError }
```

**Solución:**
1. Verifica que PostgreSQL esté corriendo:
   ```bash
   # Windows
   services.msc → PostgreSQL Service

   # Linux/Mac
   sudo systemctl status postgresql
   ```
2. Verifica las credenciales en `backend/.env`
3. Asegúrate de que la base de datos `smartstore` exista

### **Problema 2: Puerto 3000 ya está en uso**

```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solución:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

O cambia el puerto en `backend/.env`:
```env
PORT=3001
```

### **Problema 3: Error "Cannot find module"**

**Solución:**
```bash
# Reinstalar dependencias
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../frontend
rm -rf node_modules package-lock.json
npm install
```

### **Problema 4: CORS Error en el navegador**

```
Access to XMLHttpRequest blocked by CORS policy
```

**Solución:**
Verifica que el backend tenga CORS habilitado en `app.js`:
```javascript
const cors = require('cors');
app.use(cors());
```

### **Problema 5: PDF no se descarga**

**Solución:**
Ya está resuelto, pero asegúrate de que las importaciones sean:
```javascript
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
```

### **Problema 6: Gráficos no se muestran**

**Solución:**
1. Verifica que Chart.js esté instalado:
   ```bash
   npm list chart.js react-chartjs-2
   ```
2. Si no está, instala:
   ```bash
   npm install chart.js react-chartjs-2
   ```

---

## 🔐 Seguridad (Notas Importantes)

⚠️ **Este es un prototipo educativo. NO usar en producción sin implementar:**

1. **Encriptación de contraseñas** con bcrypt
2. **Tokens JWT** para autenticación
3. **Validación de inputs** en backend y frontend
4. **HTTPS** en producción
5. **Variables de entorno** seguras
6. **Rate limiting** para prevenir ataques
7. **Sanitización SQL** (actualmente se usa parámetros preparados)

---

## 🤝 Contribuir

### **Para desarrolladores que quieran mejorar el sistema:**

1. **Fork** el repositorio
2. Crea una rama: `git checkout -b feature/nueva-funcionalidad`
3. Realiza tus cambios
4. Commit: `git commit -m 'Agregar nueva funcionalidad'`
5. Push: `git push origin feature/nueva-funcionalidad`
6. Crea un **Pull Request**

### **Ideas de mejoras:**

- [ ] Encriptación de contraseñas (bcrypt)
- [ ] Autenticación JWT
- [ ] Paginación en tablas
- [ ] Búsqueda y filtros avanzados
- [ ] Gestión de categorías de productos
- [ ] Sistema de roles y permisos
- [ ] Notificaciones en tiempo real
- [ ] Dashboard con widgets personalizables
- [ ] Integración con APIs de pago
- [ ] App móvil (React Native)
- [ ] Modo offline (PWA)

---

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

## 👨‍💻 Autor

**Desarrollado para Gestión Empresarial de Software (GEDS)**

---

## 📞 Contacto y Soporte

Si tienes problemas instalando o ejecutando el proyecto:

1. Revisa la sección [Troubleshooting](#-troubleshooting)
2. Consulta **[FAQ.md](FAQ.md)** para problemas comunes
3. Verifica que cumples con los [Requisitos Previos](#-requisitos-previos)
4. Asegúrate de seguir todos los pasos de [Instalación](#-instalación-y-configuración)

---

## 🎯 Resumen de Comandos Rápidos

### **Instalación Completa (Primera vez)**

```bash
# 1. Base de datos (PostgreSQL)
psql -U postgres
CREATE DATABASE smartstore;
\c smartstore
\i DB_Leo.sql
\q

# 2. Backend
cd backend
npm install
# Crear .env con credenciales (copia de .env.example)
npm run dev

# 3. Frontend (nueva terminal)
cd frontend
npm install
npm run dev

# 4. Abrir navegador
# http://localhost:5173
```

### **Ejecución Diaria**

**Windows:**
```bash
# Doble clic en start.bat
# O manualmente:
cd backend && npm run dev    # Terminal 1
cd frontend && npm run dev   # Terminal 2
```

**Linux/Mac:**
```bash
chmod +x start.sh && ./start.sh
# O manualmente:
cd backend && npm run dev    # Terminal 1
cd frontend && npm run dev   # Terminal 2
```

---

## ✅ Checklist de Instalación

Antes de reportar un error, verifica:

- [ ] Node.js 18+ instalado (`node --version`)
- [ ] PostgreSQL 14+ instalado (`psql --version`)
- [ ] Base de datos `smartstore` creada
- [ ] Script `DB_Leo.sql` ejecutado
- [ ] Archivo `backend/.env` creado con credenciales correctas
- [ ] Dependencias backend instaladas (`npm install`)
- [ ] Dependencias frontend instaladas (`npm install`)
- [ ] Backend corriendo en puerto 3000
- [ ] Frontend corriendo en puerto 5173/5174
- [ ] Navegador abierto en `http://localhost:5173`

---

## 📦 Archivos del Proyecto

### **Documentación**
- `README.md` - Este archivo (documentación completa)
- `QUICK_START.md` - Guía de inicio rápido
- `DOCUMENTACION.md` - Índice de documentación
- `FAQ.md` - Preguntas frecuentes
- `REPORTES_VISUALES.md` - Documentación de reportes
- `backend/README.md` - Documentación del backend
- `frontend/README.md` - Documentación del frontend

### **Scripts de Inicio**
- `start.bat` - Iniciar sistema en Windows
- `start.sh` - Iniciar sistema en Linux/Mac

### **Configuración**
- `.gitignore` - Archivos a ignorar en Git
- `backend/.env.example` - Plantilla de variables de entorno
- `DB_Leo.sql` - Script de creación de base de datos

### **Código Fuente**
- `backend/src/` - Código del servidor
- `frontend/src/` - Código de la aplicación React

---

## 🌟 Estado Actual del Proyecto

**Versión:** 1.0.0  
**Estado:** Prototipo funcional ✅  
**Última actualización:** Noviembre 2025

### **Implementado:**
- ✅ Sistema de autenticación
- ✅ CRUD completo de productos
- ✅ Punto de venta funcional
- ✅ Reportes con gráficos interactivos
- ✅ Exportación a PDF
- ✅ Gestión de usuarios
- ✅ Modo oscuro/claro
- ✅ Diseño responsive
- ✅ Filtros por fecha en reportes
- ✅ Alertas de stock bajo

### **Pendiente (mejoras futuras):**
- ⏳ Encriptación de contraseñas
- ⏳ Autenticación JWT
- ⏳ Tests unitarios
- ⏳ Paginación en tablas
- ⏳ Sistema de roles
- ⏳ Notificaciones push

---

**¡Listo! 🎉 Tu sistema SmartStore está funcionando.**

Para más información, consulta la **[documentación completa](DOCUMENTACION.md)**.
