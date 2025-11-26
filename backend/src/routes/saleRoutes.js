const express = require('express');
const router = express.Router();
const saleController = require('../controllers/saleController');

// GET http://localhost:3000/api/ventas?userId=1
router.get('/', saleController.getSalesByUser);

// POST http://localhost:3000/api/ventas
router.post('/', saleController.createSale);

// GET http://localhost:3000/api/ventas/:id/detalle
router.get('/:id/detalle', saleController.getSaleDetails);

module.exports = router;



