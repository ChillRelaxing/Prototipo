const express = require('express');
const cors = require('cors');
const productRoutes = require('./routes/productRoutes');
const saleRoutes = require('./routes/saleRoutes');
const userRoutes = require('./routes/userRoutes');
// const userRoutes = require('./routes/userRoutes'); // Cuando lo crees

const app = express();

// Middlewares
app.use(cors()); // Permite que React (puerto 5173) hable con Express (puerto 3000)
app.use(express.json()); // Permite recibir JSON en el body

// Rutas
app.use('/api/productos', productRoutes);
app.use('/api/ventas', saleRoutes);
app.use('/api/usuarios', userRoutes);

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor SmartStore corriendo en el puerto ${PORT}`);
});