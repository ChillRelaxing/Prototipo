const pool = require('../config/db');

const SaleModel = {
  createSale: async (userId, products) => {
    const client = await pool.connect(); // Necesitamos un cliente exclusivo para la transacción

    try {
      await client.query('BEGIN'); // 1. Iniciamos la transacción

      // A. Calcular el total de la venta sumando los subtotales
      let totalVenta = 0;
      products.forEach(p => {
        totalVenta += p.precio * p.cantidad;
      });

      // B. Insertar la cabecera de la venta (Tabla VENTAS)
      const ventaQuery = `
        INSERT INTO ventas (id_usuario, total_venta)
        VALUES ($1, $2)
        RETURNING id_venta, fecha_venta`;
      const ventaResult = await client.query(ventaQuery, [userId, totalVenta]);
      const idVenta = ventaResult.rows[0].id_venta;

      // C. Procesar cada producto (Tabla DETALLE_VENTAS y Actualizar PRODUCTOS)
      for (const product of products) {
        // C1. Insertar detalle
        const detalleQuery = `
          INSERT INTO detalle_ventas (id_venta, id_producto, cantidad, precio_unitario, subtotal)
          VALUES ($1, $2, $3, $4, $5)`;
        const subtotal = product.precio * product.cantidad;
        await client.query(detalleQuery, [idVenta, product.id_producto, product.cantidad, product.precio, subtotal]);

        // C2. Restar del Inventario (Aquí se cumple el requerimiento funcional)
        const updateStockQuery = `
          UPDATE productos 
          SET stock_actual = stock_actual - $1 
          WHERE id_producto = $2`;
        await client.query(updateStockQuery, [product.cantidad, product.id_producto]);
      }

      await client.query('COMMIT'); // 2. Si todo salió bien, guardamos cambios permanentemente
      return { id_venta: idVenta, total: totalVenta, status: 'success' };

    } catch (error) {
      await client.query('ROLLBACK'); // 3. Si algo falló, deshacemos TODO (como si nada pasó)
      throw error;
    } finally {
      client.release(); // Liberamos la conexión
    }
  }
};

module.exports = SaleModel;
