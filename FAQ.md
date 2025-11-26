# ❓ Preguntas Frecuentes (FAQ) - SmartStore

---

## 🚀 Instalación y Configuración

### **¿Qué necesito tener instalado antes de empezar?**

Necesitas:
1. **Node.js 18+** - [Descargar aquí](https://nodejs.org/)
2. **PostgreSQL 14+** - [Descargar aquí](https://www.postgresql.org/download/)
3. Editor de código (VS Code recomendado)

### **¿Cómo sé si tengo Node.js instalado?**

Abre una terminal y ejecuta:
```bash
node --version
npm --version
```

Si ves números de versión (ej: v18.17.0), está instalado.

### **¿Cómo sé si PostgreSQL está corriendo?**

**Windows:**
- Presiona `Win + R`, escribe `services.msc`
- Busca "PostgreSQL" y verifica que esté "En ejecución"

**Mac:**
```bash
brew services list | grep postgresql
```

**Linux:**
```bash
sudo systemctl status postgresql
```

### **¿Puedo usar otro nombre de base de datos?**

Sí, pero debes:
1. Crear la base con otro nombre: `CREATE DATABASE mi_base;`
2. Cambiar `DB_NAME` en `backend/.env`

### **Olvidé mi contraseña de PostgreSQL, ¿qué hago?**

**Opción 1 (Fácil):** Reinstala PostgreSQL

**Opción 2 (Avanzado):**
1. Edita `pg_hba.conf`
2. Cambia `md5` por `trust`
3. Reinicia PostgreSQL
4. Cambia la contraseña con `ALTER USER postgres PASSWORD 'nueva';`
5. Revierte los cambios en `pg_hba.conf`

---

## 🔧 Errores Comunes

### **Error: "Cannot find module 'express'"**

**Causa:** No se instalaron las dependencias.

**Solución:**
```bash
cd backend
npm install
```

### **Error: "ECONNREFUSED 127.0.0.1:5432"**

**Causa:** PostgreSQL no está corriendo o las credenciales son incorrectas.

**Solución:**
1. Inicia PostgreSQL
2. Verifica `backend/.env`:
   ```env
   DB_USER=postgres
   DB_PASSWORD=tu_contraseña_correcta
   DB_PORT=5432
   ```

### **Error: "Port 3000 is already in use"**

**Causa:** Otro proceso está usando el puerto 3000.

**Solución:**

**Windows:**
```bash
netstat -ano | findstr :3000
taskkill /PID <número_del_PID> /F
```

**Mac/Linux:**
```bash
lsof -ti:3000 | xargs kill -9
```

O cambia el puerto en `backend/.env`:
```env
PORT=3001
```

### **Error: "doc.autoTable is not a function"**

**Causa:** Importación incorrecta de jsPDF.

**Solución:** Verifica en `ReportsPage.jsx`:
```javascript
// ✅ CORRECTO
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

// Uso:
autoTable(doc, { ... });
```

### **Error: "Access to XMLHttpRequest blocked by CORS"**

**Causa:** El frontend no puede comunicarse con el backend.

**Solución:**
1. Verifica que el backend esté corriendo
2. Verifica que `backend/src/app.js` tenga:
   ```javascript
   const cors = require('cors');
   app.use(cors());
   ```

---

## 💡 Funcionalidades

### **¿Cómo cambio entre modo claro y oscuro?**

Haz clic en el botón **🌙** (modo oscuro) o **☀️** (modo claro) en la barra de navegación superior.

### **¿Puedo tener múltiples usuarios?**

Sí, el sistema es multi-tenant. Cada usuario registrado:
- Tiene su propio inventario
- Ve solo sus propias ventas
- Puede tener un plan diferente

### **¿Cómo exporto mis reportes a PDF?**

1. Ve a **"📊 Reportes"**
2. (Opcional) Aplica filtros de fecha
3. Haz clic en **"📄 Exportar PDF"**
4. El archivo se descarga automáticamente

### **¿Los filtros de fecha afectan la exportación PDF?**

Sí, el PDF incluye solo los datos del rango de fechas seleccionado.

### **¿Qué son los planes de suscripción?**

Actualmente son solo categorías (Básico, Intermedio, Avanzado). En una versión futura podrían limitar funcionalidades.

### **¿Puedo editar una venta después de procesarla?**

No, las ventas son inmutables. Esto es para mantener integridad contable.

### **¿Qué pasa si vendo más productos del stock disponible?**

El sistema valida que haya stock suficiente antes de procesar la venta.

---

## 🛠️ Desarrollo

### **¿Dónde cambio los colores del sistema?**

Los colores están definidos en cada componente. Busca:
- `#d4a574` (beige principal)
- `#b8956a` (tierra)
- `#8b7355` (marrón)

Para cambiarlos todos, busca y reemplaza en `frontend/src/`.

### **¿Cómo agrego un nuevo campo a productos?**

1. Agrega el campo en la base de datos:
   ```sql
   ALTER TABLE productos ADD COLUMN categoria VARCHAR(50);
   ```
2. Modifica `ProductForm.jsx` para incluir el input
3. Actualiza `productController.js` para guardar el campo
4. Actualiza `InventoryPage.jsx` para mostrar el campo

### **¿Cómo agrego una nueva página/módulo?**

1. Crea el componente: `frontend/src/pages/MiNuevaPagina.jsx`
2. Importa en `App.jsx`:
   ```javascript
   import MiNuevaPagina from './pages/MiNuevaPagina';
   ```
3. Agrega botón de navegación:
   ```javascript
   <button onClick={() => setPagina('minueva')}>Mi Módulo</button>
   ```
4. Agrega routing:
   ```javascript
   {pagina === 'minueva' && <MiNuevaPagina darkMode={darkMode} />}
   ```

### **¿Cómo agrego un nuevo endpoint en la API?**

1. Crea la ruta en `backend/src/routes/`:
   ```javascript
   router.get('/nuevo-endpoint', controlador.nuevaFuncion);
   ```
2. Crea el controlador en `backend/src/controllers/`:
   ```javascript
   const nuevaFuncion = async (req, res) => {
     // Lógica aquí
     res.json({ data: 'resultado' });
   };
   ```
3. Registra la ruta en `app.js`:
   ```javascript
   app.use('/api/nueva-ruta', nuevaRuta);
   ```

### **¿Cómo pruebo los endpoints sin el frontend?**

Usa **Postman** o **Insomnia**:

1. Descarga Postman: [https://www.postman.com/](https://www.postman.com/)
2. Crea una nueva request
3. Método: GET/POST/PUT/DELETE
4. URL: `http://localhost:3000/api/productos?userId=1`
5. Body (si es POST/PUT):
   ```json
   {
     "nombre": "Test",
     "precio_venta": 100
   }
   ```

---

## 🔐 Seguridad

### **¿Las contraseñas están encriptadas?**

**No**, actualmente se guardan en texto plano. Esto es un prototipo educativo.

**Para producción**, instala bcrypt:
```bash
npm install bcrypt
```

Y en `userController.js`:
```javascript
const bcrypt = require('bcrypt');
const hashedPassword = await bcrypt.hash(password, 10);
```

### **¿Cómo implemento autenticación con JWT?**

1. Instala jsonwebtoken:
   ```bash
   npm install jsonwebtoken
   ```
2. Genera token al login:
   ```javascript
   const jwt = require('jsonwebtoken');
   const token = jwt.sign({ userId: user.id }, 'SECRET_KEY', { expiresIn: '24h' });
   res.json({ token });
   ```
3. Valida en middleware:
   ```javascript
   const verificarToken = (req, res, next) => {
     const token = req.headers['authorization'];
     jwt.verify(token, 'SECRET_KEY', (err, decoded) => {
       if (err) return res.status(401).json({ error: 'No autorizado' });
       req.userId = decoded.userId;
       next();
     });
   };
   ```

### **¿Es seguro subir esto a producción?**

**No**, necesitas:
- Encriptación de contraseñas
- Autenticación JWT
- HTTPS
- Validación de inputs
- Rate limiting
- Manejo de errores robusto
- Variables de entorno seguras

---

## 📊 Base de Datos

### **¿Puedo usar MySQL en lugar de PostgreSQL?**

Sí, pero deberás:
1. Instalar el driver: `npm install mysql2`
2. Cambiar la configuración en `db.js`
3. Adaptar las queries (la sintaxis SQL puede variar)

### **¿Cómo hago un backup de la base de datos?**

```bash
# Exportar
pg_dump -U postgres smartstore > backup.sql

# Importar
psql -U postgres smartstore < backup.sql
```

### **¿Cómo reseteo la base de datos?**

```bash
psql -U postgres
DROP DATABASE smartstore;
CREATE DATABASE smartstore;
\c smartstore
\i DB_Leo.sql
```

### **¿Puedo ver los datos directamente en la base?**

Sí:
1. Abre pgAdmin
2. Navega a smartstore → Schemas → public → Tables
3. Click derecho en una tabla → View/Edit Data → All Rows

---

## 🚀 Despliegue

### **¿Cómo subo esto a internet?**

Opciones gratuitas:

**Backend:**
- [Render](https://render.com/) - Incluye PostgreSQL gratis
- [Railway](https://railway.app/) - $5 de crédito inicial
- [Heroku](https://www.heroku.com/) - PostgreSQL addon

**Frontend:**
- [Vercel](https://vercel.com/) - Gratis ilimitado
- [Netlify](https://www.netlify.com/) - Gratis ilimitado
- [GitHub Pages](https://pages.github.com/) - Gratis

### **¿Necesito dominio propio?**

No, los servicios arriba te dan un subdominio gratis:
- `mi-app.vercel.app`
- `mi-api.render.com`

### **¿Cómo configuro las variables de entorno en producción?**

Cada plataforma tiene su interfaz:
- **Render:** Dashboard → Environment → Add Variable
- **Vercel:** Project Settings → Environment Variables
- **Heroku:** Settings → Config Vars

---

## 💬 Soporte

### **¿Dónde puedo reportar bugs?**

En el repositorio de GitHub (si aplica), o contacta al equipo de desarrollo.

### **¿Puedo contribuir al proyecto?**

Sí, lee el archivo `README.md` sección "Contribuir".

### **¿Hay documentación de la API?**

Sí, en `backend/README.md` están todos los endpoints documentados.

---

**¿Tu pregunta no está aquí?** Revisa el `README.md` completo o la documentación específica de cada módulo.
