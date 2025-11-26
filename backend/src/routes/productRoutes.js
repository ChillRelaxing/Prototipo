const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Definir las rutas
// GET http://localhost:3000/api/productos?userId=1
router.get('/', productController.getProducts);

// POST http://localhost:3000/api/productos
router.post('/', productController.createProduct);

// PUT http://localhost:3000/api/productos/:id
router.put('/:id', productController.updateProduct);

// DELETE http://localhost:3000/api/productos/:id
router.delete('/:id', productController.deleteProduct);

module.exports = router;