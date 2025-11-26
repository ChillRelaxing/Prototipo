const pool = require('../config/db');

const ProductModel = {
  // Obtener todos los productos de un usuario (tienda)
  getAllByUserId: async (userId) => {
    const query = 'SELECT * FROM productos WHERE id_usuario = $1 ORDER BY nombre ASC';
    const { rows } = await pool.query(query, [userId]);
    return rows;
  },

  // Crear un nuevo producto
  create: async (data) => {
    const { id_usuario, nombre, precio_venta, stock_actual } = data;
    // Valores opcionales con defaults
    const descripcion = data.descripcion || null;
    const costo_compra = data.costo_compra || 0; // NOT NULL en BD, default 0
    const stock_minimo = data.stock_minimo || 5; // Default: 5 unidades como stock mínimo
    
    const query = `
      INSERT INTO productos 
      (id_usuario, nombre, descripcion, precio_venta, costo_compra, stock_actual, stock_minimo)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *`;
    const values = [id_usuario, nombre, descripcion, precio_venta, costo_compra, stock_actual, stock_minimo];
    const { rows } = await pool.query(query, values);
    return rows[0];
  },
  
  // Actualizar Stock (para cuando se realiza una venta)
  updateStock: async (id_producto, cantidadRestar) => {
    const query = `
      UPDATE productos 
      SET stock_actual = stock_actual - $1 
      WHERE id_producto = $2 
      RETURNING *`;
    const { rows } = await pool.query(query, [cantidadRestar, id_producto]);
    return rows[0];
  },

  // Actualizar producto completo
  update: async (id_producto, data) => {
    const { nombre, descripcion, precio_venta, costo_compra, stock_actual, stock_minimo } = data;
    const query = `
      UPDATE productos 
      SET nombre = $1, descripcion = $2, precio_venta = $3, costo_compra = $4, 
          stock_actual = $5, stock_minimo = $6
      WHERE id_producto = $7
      RETURNING *`;
    const values = [nombre, descripcion, precio_venta, costo_compra, stock_actual, stock_minimo || 5, id_producto];
    const { rows } = await pool.query(query, values);
    return rows[0];
  },

  // Eliminar producto
  delete: async (id_producto) => {
    const query = 'DELETE FROM productos WHERE id_producto = $1 RETURNING *';
    const { rows } = await pool.query(query, [id_producto]);
    return rows[0];
  }
};

module.exports = ProductModel;