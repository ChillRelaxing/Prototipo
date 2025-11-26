import { useState, useEffect } from 'react';
import api from '../services/api';

const ProductForm = ({ userId, darkMode, productoEditando, onProductAdded, onCancelar }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio_venta: '',
    costo_compra: '',
    stock_actual: '',
    stock_minimo: 5,
    id_usuario: userId
  });

  // Cargar datos del producto cuando se está editando
  useEffect(() => {
    if (productoEditando) {
      setFormData({
        nombre: productoEditando.nombre,
        descripcion: productoEditando.descripcion || '',
        precio_venta: productoEditando.precio_venta,
        costo_compra: productoEditando.costo_compra,
        stock_actual: productoEditando.stock_actual,
        stock_minimo: productoEditando.stock_minimo || 5,
        id_usuario: userId
      });
    } else {
      limpiarFormulario();
    }
  }, [productoEditando, userId]);

  const limpiarFormulario = () => {
    setFormData({ 
      nombre: '', 
      descripcion: '', 
      precio_venta: '', 
      costo_compra: '', 
      stock_actual: '', 
      stock_minimo: 5,
      id_usuario: userId 
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (productoEditando) {
        // Actualizar producto existente
        await api.put(`/productos/${productoEditando.id_producto}`, formData);
        alert('✅ Producto actualizado');
      } else {
        // Crear nuevo producto
        await api.post('/productos', formData);
        alert('✅ Producto creado');
      }
      
      limpiarFormulario();
      if (onProductAdded) onProductAdded();
    } catch (error) {
      console.error(error);
      alert('❌ Error al guardar');
    }
  };

  const handleCancelar = () => {
    limpiarFormulario();
    if (onCancelar) onCancelar();
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      style={{ 
        marginBottom: '30px', 
        padding: '25px', 
        border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0',
        borderRadius: '12px',
        background: darkMode ? '#1a1a1a' : 'white',
        boxShadow: darkMode ? '0 2px 12px rgba(0,0,0,0.5)' : '0 2px 12px rgba(0,0,0,0.06)'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
        <h3 style={{ margin: 0, color: darkMode ? '#d4a574' : '#5c5c5c' }}>
          {productoEditando ? '✏️ Editar Producto' : '➕ Agregar Nuevo Producto'}
        </h3>
        {productoEditando && (
          <button 
            type="button"
            onClick={handleCancelar}
            style={{ 
              background: '#8b7355', 
              color: 'white', 
              border: 'none', 
              padding: '6px 12px', 
              borderRadius: '6px',
              cursor: 'pointer',
              boxShadow: '0 1px 4px rgba(139,115,85,0.25)'
            }}
          >
            Cancelar
          </button>
        )}
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
        <div>
          <label style={{...labelStyle, color: darkMode ? '#999' : '#5c5c5c'}}>Nombre del Producto *</label>
          <input 
            name="nombre" 
            placeholder="Ej: Camisa Hombre" 
            value={formData.nombre} 
            onChange={handleChange} 
            required 
            style={{...inputStyle, background: darkMode ? '#2d2d2d' : '#fafaf8', color: darkMode ? '#e0e0e0' : '#333', border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0'}}
          />
        </div>
        
        <div>
          <label style={{...labelStyle, color: darkMode ? '#999' : '#5c5c5c'}}>Descripción *</label>
          <input 
            name="descripcion" 
            placeholder="Ej: Camisa casual manga corta" 
            value={formData.descripcion} 
            onChange={handleChange} 
            required 
            style={{...inputStyle, background: darkMode ? '#2d2d2d' : '#fafaf8', color: darkMode ? '#e0e0e0' : '#333', border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0'}}
          />
        </div>
        
        <div>
          <label style={{...labelStyle, color: darkMode ? '#999' : '#5c5c5c'}}>Precio de Venta ($) *</label>
          <input 
            name="precio_venta" 
            type="number" 
            step="0.01" 
            min="0"
            placeholder="15.00" 
            value={formData.precio_venta} 
            onChange={handleChange} 
            required 
            style={{...inputStyle, background: darkMode ? '#2d2d2d' : '#fafaf8', color: darkMode ? '#e0e0e0' : '#333', border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0'}}
          />
        </div>
        
        <div>
          <label style={{...labelStyle, color: darkMode ? '#999' : '#5c5c5c'}}>Costo de Compra ($) *</label>
          <input 
            name="costo_compra" 
            type="number" 
            step="0.01" 
            min="0"
            placeholder="10.00" 
            value={formData.costo_compra} 
            onChange={handleChange} 
            required 
            style={{...inputStyle, background: darkMode ? '#2d2d2d' : '#fafaf8', color: darkMode ? '#e0e0e0' : '#333', border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0'}}
          />
        </div>
        
        <div>
          <label style={{...labelStyle, color: darkMode ? '#999' : '#5c5c5c'}}>Stock Actual *</label>
          <input 
            name="stock_actual" 
            type="number" 
            min="0"
            placeholder="50" 
            value={formData.stock_actual} 
            onChange={handleChange} 
            required 
            style={{...inputStyle, background: darkMode ? '#2d2d2d' : '#fafaf8', color: darkMode ? '#e0e0e0' : '#333', border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0'}}
          />
        </div>
        
        <div>
          <label style={{...labelStyle, color: darkMode ? '#999' : '#5c5c5c'}}>
            Stock Mínimo (Alerta) 
            <span style={{ fontSize: '12px', color: darkMode ? '#777' : '#6c757d', marginLeft: '5px' }}>
              ⚠️ Avisa cuando el stock llegue a este número
            </span>
          </label>
          <input 
            name="stock_minimo" 
            type="number" 
            min="1"
            placeholder="5" 
            value={formData.stock_minimo} 
            onChange={handleChange} 
            style={{...inputStyle, background: darkMode ? '#2d2d2d' : '#fafaf8', color: darkMode ? '#e0e0e0' : '#333', border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0'}}
          />
        </div>
      </div>
      
      <button 
        type="submit" 
        style={{ 
          background: '#d4a574', 
          color: 'white',
          border: 'none', 
          padding: '14px 35px', 
          cursor: 'pointer',
          borderRadius: '8px',
          fontWeight: '600',
          marginTop: '20px',
          fontSize: '16px',
          boxShadow: '0 2px 8px rgba(212,165,116,0.3)',
          transition: 'all 0.3s'
        }}
        onMouseOver={(e) => e.target.style.transform = 'translateY(-3px)'}
        onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
      >
        {productoEditando ? '💾 Actualizar Producto' : '➕ Crear Producto'}
      </button>
    </form>
  );
};

const inputStyle = {
  padding: '10px',
  border: '1px solid #e8e5e0',
  borderRadius: '8px',
  fontSize: '14px',
  width: '100%',
  boxSizing: 'border-box',
  background: '#fafaf8'
};

const labelStyle = {
  display: 'block',
  fontSize: '13px',
  fontWeight: 'bold',
  marginBottom: '5px',
  color: '#5c5c5c'
};

export default ProductForm;
