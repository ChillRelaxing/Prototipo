# 🎨 SmartStore Frontend

Frontend de la aplicación SmartStore desarrollado con **React 19** y **Vite 7**.

---

## 🛠️ Tecnologías

- **React** 19.2.0 - Framework UI
- **Vite** 7.2.4 - Build tool y dev server
- **Axios** 1.13.2 - Cliente HTTP
- **Chart.js** 4.5.1 - Gráficos interactivos
- **react-chartjs-2** 5.3.1 - Integración React + Chart.js
- **jsPDF** 3.0.4 - Generación de PDFs
- **jspdf-autotable** 5.0.2 - Tablas en PDF

---

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

---

## 🌐 Configuración de API

El frontend se conecta al backend a través de Axios. La configuración está en:

**`src/services/api.js`**
```javascript
const api = axios.create({
  baseURL: 'http://localhost:3000/api'
});
```

Si tu backend usa otro puerto o dominio, cámbialo aquí.

---

## 📂 Estructura

```
src/
├── App.jsx                 # Componente principal (navegación, auth)
├── main.jsx                # Punto de entrada
├── components/             # Componentes reutilizables
│   └── ProductForm.jsx
├── pages/                  # Páginas principales
│   ├── InventoryPage.jsx   # Gestión de productos
│   ├── SalesPage.jsx       # Punto de venta
│   ├── ReportsPage.jsx     # Reportes con gráficos
│   ├── UsersPage.jsx       # CRUD de usuarios
│   └── RegisterPage.jsx    # Registro de usuarios
├── services/
│   └── api.js              # Configuración Axios
└── assets/                 # Imágenes, íconos
```

---

## 🎨 Características

### **Modo Oscuro/Claro**
- Toggle en la barra de navegación
- Todos los componentes soportan ambos temas
- Colores cálidos (beige, marrón) en modo claro

### **Gráficos Interactivos**
- Ventas diarias (barras)
- Métodos de pago (circular)
- Stock por producto (barras)
- Responsive y animados

### **Exportación PDF**
- Reportes completos con jsPDF
- Tablas con jspdf-autotable
- Incluye alertas de stock bajo

### **Diseño Responsive**
- Grid layout adaptativo
- Scroll horizontal en tablas
- Mobile-friendly

---

## 🚀 Scripts Disponibles

```bash
# Desarrollo
npm run dev              # Inicia servidor en http://localhost:5173

# Producción
npm run build            # Genera build en /dist
npm run preview          # Preview del build

# Linting
npm run lint             # Ejecuta ESLint
```

---

## 🔧 Variables de Entorno

Si necesitas cambiar la URL del backend, puedes crear un archivo `.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

Y usar en `api.js`:
```javascript
baseURL: import.meta.env.VITE_API_URL
```

---

## 📝 Notas de Desarrollo

### **Estado Global**
- Se usa **useState** y **useEffect** hooks
- No se usa Redux (sistema pequeño)
- Estado compartido a través de props

### **Routing**
- Navegación interna sin react-router-dom
- Estado `pagina` en App.jsx controla qué página mostrar

### **Estilos**
- CSS-in-JS (inline styles)
- Sin CSS modules ni styled-components
- Colores definidos directamente en componentes

### **Validaciones**
- Validaciones básicas en frontend
- Backend también valida (doble seguridad)

---

## 🐛 Troubleshooting

### **Error: Cannot find module 'chart.js'**
```bash
npm install chart.js react-chartjs-2
```

### **Error: PDF no se descarga**
Verifica las importaciones en `ReportsPage.jsx`:
```javascript
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
```

### **Error: CORS**
El backend debe tener CORS habilitado. Verifica que el backend esté corriendo.

---

## 📄 Licencia

MIT
