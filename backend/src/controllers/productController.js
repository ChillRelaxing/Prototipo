const ProductModel = require('../models/Product.js');

const getProducts = async (req, res) => {
  try {
    // NOTA: En un sistema real, el userId vendría del token de login (req.user.id)
    // Para el MVP inicial, lo podemos recibir por query o body temporalmente
    const { userId } = req.query; 
    
    if(!userId) return res.status(400).json({ error: 'Falta el ID de usuario' });

    const products = await ProductModel.getAllByUserId(userId);
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const createProduct = async (req, res) => {
  try {
    // Validamos que vengan los datos obligatorios del MVP
    const { id_usuario, nombre, precio_venta, stock_actual } = req.body;
    
    if (!id_usuario || !nombre || !precio_venta) {
      return res.status(400).json({ message: "Faltan datos obligatorios" });
    }

    const newProduct = await ProductModel.create(req.body);
    res.status(201).json({ message: "Producto creado", product: newProduct });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedProduct = await ProductModel.update(id, req.body);
    
    if (!updatedProduct) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }
    
    res.json({ message: "Producto actualizado", product: updatedProduct });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await ProductModel.delete(id);
    
    if (!deletedProduct) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }
    
    res.json({ message: "Producto eliminado", product: deletedProduct });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getProducts, createProduct, updateProduct, deleteProduct };
