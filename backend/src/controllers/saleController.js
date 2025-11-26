const SaleModel = require('../models/Sale');
const pool = require('../config/db');

// CREAR UNA NUEVA VENTA
// POST /api/ventas
const createSale = async (req, res) => {
  try {
    const { userId, products } = req.body;

    // Validación básica
    if (!userId || !products || products.length === 0) {
      return res.status(400).json({ error: "Datos incompletos" });
    }

    // Llamamos al modelo que maneja la transacción
    const result = await SaleModel.createSale(userId, products);
    
    res.status(201).json({ 
      message: "Venta registrada exitosamente", 
      venta: result 
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al registrar venta" });
  }
};

// OBTENER VENTAS DE UN USUARIO
// GET /api/ventas?userId=1
const getSalesByUser = async (req, res) => {
  try {
    const { userId } = req.query;
    
    if (!userId) {
      return res.status(400).json({ error: "Falta el ID de usuario" });
    }

    const query = `
      SELECT id_venta, fecha_venta, total_venta, metodo_pago
      FROM ventas 
      WHERE id_usuario = $1 
      ORDER BY fecha_venta DESC
      LIMIT 20`;
      
    const result = await pool.query(query, [userId]);
    res.json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener ventas" });
  }
};

// OBTENER DETALLES DE UNA VENTA ESPECÍFICA
// GET /api/ventas/:id/detalle
const getSaleDetails = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Hacemos un JOIN para traer el nombre del producto, no solo su ID
    const query = `
      SELECT p.nombre, d.cantidad, d.precio_unitario, d.subtotal
      FROM detalle_ventas d
      JOIN productos p ON d.id_producto = p.id_producto
      WHERE d.id_venta = $1`;
      
    const result = await pool.query(query, [id]);
    res.json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener detalles" });
  }
};

module.exports = { createSale, getSalesByUser, getSaleDetails };
