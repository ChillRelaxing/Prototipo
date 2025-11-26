# 🔧 SmartStore Backend

Backend de la aplicación SmartStore desarrollado con **Node.js**, **Express** y **PostgreSQL**.

---

## 🛠️ Tecnologías

- **Node.js** 18+ - Runtime JavaScript
- **Express** 5.1.0 - Framework web
- **PostgreSQL** 14+ - Base de datos relacional
- **pg** 8.16.3 - Driver PostgreSQL para Node.js
- **dotenv** 17.2.3 - Variables de entorno
- **CORS** 2.8.5 - Control de acceso HTTP
- **Nodemon** 3.1.11 - Auto-reload en desarrollo

---

## 📦 Instalación

### **1. Instalar Dependencias**

```bash
npm install
```

### **2. Configurar Variables de Entorno**

Crea un archivo `.env` en la raíz de la carpeta `backend/`:

```env
# Configuración de PostgreSQL
DB_USER=postgres
DB_HOST=localhost
DB_NAME=smartstore
DB_PASSWORD=tu_contraseña
DB_PORT=5432

# Puerto del servidor Express
PORT=3000
```

⚠️ **IMPORTANTE:** Reemplaza `tu_contraseña` con tu contraseña real de PostgreSQL.

### **3. Crear la Base de Datos**

```bash
# Conectarse a PostgreSQL
psql -U postgres

# Crear la base de datos
CREATE DATABASE smartstore;

# Conectarse a la base
\c smartstore

# Ejecutar el script
\i 'ruta/completa/a/DB_Leo.sql'

# O desde línea de comandos
psql -U postgres -d smartstore -f ../DB_Leo.sql
```

### **4. Iniciar el Servidor**

```bash
# Modo desarrollo (con auto-reload)
npm run dev

# Modo producción
npm start
```

Deberías ver:
```
🚀 Servidor SmartStore corriendo en el puerto 3000
✅ Conexión exitosa a PostgreSQL
```

---

## 📂 Estructura

```
backend/
├── src/
│   ├── app.js              # Punto de entrada del servidor
│   ├── config/
│   │   └── db.js           # Configuración de conexión PostgreSQL
│   ├── controllers/        # Lógica de negocio
│   │   ├── userController.js
│   │   ├── productController.js
│   │   └── saleController.js
│   ├── models/             # (Opcional) Esquemas de datos
│   │   ├── Product.js
│   │   └── Sale.js
│   └── routes/             # Definición de endpoints
│       ├── userRoutes.js
│       ├── productRoutes.js
│       └── saleRoutes.js
├── .env                    # Variables de entorno (NO subir a Git)
├── .gitignore
├── package.json
└── README.md
```

---

## 🔌 API Endpoints

### **👤 Usuarios**

#### **POST** `/api/usuarios/registro`
Registrar nuevo usuario.

**Body:**
```json
{
  "nombre_negocio": "Tienda Ejemplo",
  "email": "ejemplo@mail.com",
  "password": "123456",
  "plan": "Basico"
}
```

**Response:**
```json
{
  "message": "Usuario registrado",
  "user": {
    "id_usuario": 1,
    "nombre_negocio": "Tienda Ejemplo",
    "plan_suscripcion": "Basico"
  }
}
```

#### **POST** `/api/usuarios/login`
Iniciar sesión.

**Body:**
```json
{
  "email": "ejemplo@mail.com",
  "password": "123456"
}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id_usuario": 1,
    "nombre": "Tienda Ejemplo",
    "plan": "Basico"
  }
}
```

#### **GET** `/api/usuarios`
Obtener todos los usuarios.

#### **GET** `/api/usuarios/:id`
Obtener usuario por ID.

#### **PUT** `/api/usuarios/:id`
Actualizar usuario.

**Body:**
```json
{
  "nombre_negocio": "Nuevo Nombre",
  "email": "nuevo@mail.com",
  "password": "nueva_pass",
  "plan_suscripcion": "Avanzado"
}
```

#### **DELETE** `/api/usuarios/:id`
Eliminar usuario (validar que no tenga productos asociados).

---

### **📦 Productos**

#### **GET** `/api/productos?userId={id}`
Obtener productos del usuario.

#### **POST** `/api/productos`
Crear nuevo producto.

**Body:**
```json
{
  "nombre": "Producto Ejemplo",
  "descripcion": "Descripción del producto",
  "precio_venta": 100.00,
  "costo_compra": 50.00,
  "stock_actual": 20,
  "stock_minimo": 5,
  "userId": 1
}
```

#### **PUT** `/api/productos/:id`
Actualizar producto.

#### **DELETE** `/api/productos/:id`
Eliminar producto.

---

### **💰 Ventas**

#### **GET** `/api/ventas?userId={id}`
Obtener ventas del usuario.

#### **POST** `/api/ventas`
Registrar nueva venta.

**Body:**
```json
{
  "userId": 1,
  "total_venta": 150.00,
  "metodo_pago": "Tarjeta",
  "productos": [
    {
      "id_producto": 1,
      "cantidad": 2,
      "precio_unitario": 50.00
    },
    {
      "id_producto": 2,
      "cantidad": 1,
      "precio_unitario": 50.00
    }
  ]
}
```

**Response:**
```json
{
  "message": "Venta registrada con éxito",
  "id_venta": 1,
  "total": 150.00
}
```

#### **GET** `/api/ventas/:id/detalle`
Obtener detalle de venta.

**Response:**
```json
[
  {
    "nombre": "Producto A",
    "cantidad": 2,
    "precio_unitario": 50.00,
    "subtotal": 100.00
  },
  {
    "nombre": "Producto B",
    "cantidad": 1,
    "precio_unitario": 50.00,
    "subtotal": 50.00
  }
]
```

---

## 🗄️ Esquema de Base de Datos

### **Tabla: usuarios**
```sql
id_usuario SERIAL PRIMARY KEY
nombre_negocio VARCHAR(100) NOT NULL
email VARCHAR(100) UNIQUE NOT NULL
password VARCHAR(255) NOT NULL
plan_suscripcion tipo_plan DEFAULT 'Basico'
fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
```

### **Tabla: productos**
```sql
id_producto SERIAL PRIMARY KEY
id_usuario INT NOT NULL
nombre VARCHAR(100) NOT NULL
descripcion TEXT
precio_venta NUMERIC(10, 2) NOT NULL
costo_compra NUMERIC(10, 2) NOT NULL
stock_actual INT NOT NULL DEFAULT 0
stock_minimo INT DEFAULT 5
```

### **Tabla: ventas**
```sql
id_venta SERIAL PRIMARY KEY
id_usuario INT NOT NULL
fecha_venta TIMESTAMP DEFAULT CURRENT_TIMESTAMP
total_venta NUMERIC(10, 2) NOT NULL
metodo_pago VARCHAR(50) DEFAULT 'Efectivo'
```

### **Tabla: detalle_ventas**
```sql
id_detalle SERIAL PRIMARY KEY
id_venta INT NOT NULL
id_producto INT NOT NULL
cantidad INT NOT NULL
precio_unitario NUMERIC(10, 2) NOT NULL
subtotal NUMERIC(10, 2) NOT NULL
```

---

## 🔒 Seguridad

⚠️ **Este es un prototipo educativo. Para producción:**

1. **Encriptar contraseñas** con bcrypt:
   ```bash
   npm install bcrypt
   ```
   ```javascript
   const bcrypt = require('bcrypt');
   const hashedPassword = await bcrypt.hash(password, 10);
   ```

2. **Implementar JWT**:
   ```bash
   npm install jsonwebtoken
   ```
   ```javascript
   const jwt = require('jsonwebtoken');
   const token = jwt.sign({ userId: user.id }, 'SECRET_KEY', { expiresIn: '24h' });
   ```

3. **Validar inputs** con express-validator:
   ```bash
   npm install express-validator
   ```

4. **Rate limiting** con express-rate-limit:
   ```bash
   npm install express-rate-limit
   ```

5. **Helmet** para headers de seguridad:
   ```bash
   npm install helmet
   ```

---

## 🧪 Testing (Futuro)

Para agregar tests:

```bash
# Instalar Jest
npm install --save-dev jest supertest

# Crear tests
mkdir tests
touch tests/users.test.js
```

Ejemplo de test:
```javascript
const request = require('supertest');
const app = require('../src/app');

test('POST /api/usuarios/registro', async () => {
  const response = await request(app)
    .post('/api/usuarios/registro')
    .send({
      nombre_negocio: 'Test',
      email: 'test@test.com',
      password: '123456'
    });
  expect(response.status).toBe(201);
});
```

---

## 🐛 Troubleshooting

### **Error: Connection refused**
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```

**Solución:**
1. Verifica que PostgreSQL esté corriendo:
   ```bash
   # Windows
   services.msc → PostgreSQL Service
   
   # Linux
   sudo systemctl start postgresql
   
   # Mac
   brew services start postgresql
   ```

2. Verifica las credenciales en `.env`

### **Error: database "smartstore" does not exist**

**Solución:**
```bash
psql -U postgres
CREATE DATABASE smartstore;
```

### **Error: password authentication failed**

**Solución:**
Verifica que `DB_PASSWORD` en `.env` sea correcta.

### **Error: Port 3000 already in use**

**Solución:**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

O cambia el puerto en `.env`:
```env
PORT=3001
```

---

## 📝 Mejoras Futuras

- [ ] Implementar JWT para autenticación
- [ ] Encriptar contraseñas con bcrypt
- [ ] Agregar validaciones con express-validator
- [ ] Implementar paginación en endpoints
- [ ] Agregar búsqueda y filtros
- [ ] Sistema de logs (winston)
- [ ] Tests unitarios y de integración
- [ ] Documentación con Swagger
- [ ] Rate limiting
- [ ] Middleware de manejo de errores centralizado

---

## 🚀 Despliegue

### **Heroku**
```bash
heroku create smartstore-api
heroku addons:create heroku-postgresql:hobby-dev
git push heroku main
```

### **Railway**
```bash
railway login
railway init
railway add
railway up
```

### **Render**
1. Conecta tu repositorio
2. Selecciona "Web Service"
3. Configura variables de entorno
4. Deploy

---

## 📄 Licencia

MIT

---

## 👨‍💻 Desarrollo

```bash
# Modo desarrollo con auto-reload
npm run dev

# Modo producción
npm start
```

**Puerto:** http://localhost:3000
