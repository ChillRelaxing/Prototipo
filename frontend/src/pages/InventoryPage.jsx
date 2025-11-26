import { useEffect, useState } from 'react';
import api from '../services/api';
import ProductForm from '../components/ProductForm'; // <--- Importamos el formulario

const InventoryPage = ({ userId, darkMode }) => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editando, setEditando] = useState(null); // Producto en edición

  // Esta función carga los datos (la sacamos afuera para poder reusarla)
  const fetchProductos = async () => {
    try {
      const response = await api.get(`/productos?userId=${userId}`);
      setProductos(response.data);
    } catch (err) {
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductos();
  }, []);

  // Función para eliminar producto
  const eliminarProducto = async (id, nombre) => {
    if (!confirm(`¿Estás seguro de eliminar "${nombre}"?`)) return;
    
    try {
      await api.delete(`/productos/${id}`);
      alert('✅ Producto eliminado');
      fetchProductos();
    } catch (error) {
      console.error(error);
      alert('❌ Error al eliminar producto');
    }
  };

  // Función para iniciar edición
  const iniciarEdicion = (producto) => {
    setEditando(producto);
  };

  // Función para cancelar edición
  const cancelarEdicion = () => {
    setEditando(null);
  };

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{
        background: darkMode ? '#2d2d2d' : 'white',
        borderRadius: '12px',
        padding: '30px',
        boxShadow: darkMode ? '0 2px 12px rgba(0,0,0,0.5)' : '0 2px 12px rgba(0,0,0,0.06)',
        border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0'
      }}>
        <h1 style={{
          fontSize: '32px',
          fontWeight: '700',
          color: '#d4a574',
          marginBottom: '25px'
        }}>📦 Gestión de Inventario</h1>
      
      {/* Formulario de agregar/editar */}
      <ProductForm 
        userId={userId}
        darkMode={darkMode}
        productoEditando={editando}
        onProductAdded={() => {
          fetchProductos();
          setEditando(null);
        }}
        onCancelar={cancelarEdicion}
      />
      
      <hr />

      {loading ? (
        <p style={{ color: darkMode ? '#999' : '#333' }}>Cargando...</p>
      ) : (
        <div>
          <h2 style={{ color: darkMode ? '#d4a574' : '#5c5c5c' }}>Lista de Productos ({productos.length})</h2>
          {productos.length === 0 ? (
            <p style={{ color: darkMode ? '#999' : '#333' }}>No hay productos registrados.</p>
          ) : (
            <table
              style={{
                width: "100%",
                borderCollapse: "separate",
                borderSpacing: "0",
                marginTop: "20px",
                overflow: "hidden",
                borderRadius: "12px",
                boxShadow: darkMode ? "0 4px 15px rgba(0,0,0,0.5)" : "0 4px 15px rgba(0,0,0,0.08)",
                background: darkMode ? '#1a1a1a' : 'white'
              }}
            >
              <thead>
                <tr style={{ 
                  background: "#d4a574", 
                  color: "white", 
                  textAlign: "left" 
                }}>
                  <th style={{ padding: "12px" }}>Producto</th>
                  <th style={{ padding: "12px" }}>Descripción</th>
                  <th style={{ padding: "12px" }}>Precio Venta</th>
                  <th style={{ padding: "12px" }}>Costo Compra</th>
                  <th style={{ padding: "12px" }}>Stock Actual</th>
                  <th style={{ padding: "12px" }}>Alerta Stock</th>
                  <th style={{ padding: "12px", textAlign: "center" }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((prod) => (
                  <tr
                    key={prod.id_producto}
                    style={{ borderBottom: darkMode ? "1px solid #404040" : "1px solid #eee" }}
                  >
                    <td style={{ padding: "10px", fontWeight: "bold", color: darkMode ? '#e0e0e0' : '#333' }}>{prod.nombre}</td>
                    <td style={{ padding: "10px", color: darkMode ? '#999' : "#666" }}>{prod.descripcion}</td>
                    <td style={{ padding: "10px", color: "#28a745", fontWeight: "bold" }}>${prod.precio_venta}</td>
                    <td style={{ padding: "10px", color: darkMode ? '#999' : "#6c757d" }}>${prod.costo_compra}</td>
                    <td
                      style={{
                        padding: "10px",
                        color: prod.stock_actual <= prod.stock_minimo ? (darkMode ? "#ff6b6b" : "red") : (darkMode ? '#e0e0e0' : "black"),
                        fontWeight: prod.stock_actual <= prod.stock_minimo ? "bold" : "normal",
                      }}
                    >
                      {prod.stock_actual}{" "}
                      {prod.stock_actual <= prod.stock_minimo && "⚠️"}
                    </td>
                    <td style={{ padding: "10px", fontSize: "13px", color: "#6c757d" }}>
                      Min: {prod.stock_minimo}
                    </td>
                    <td style={{ padding: "10px", textAlign: "center" }}>
                      <button
                        onClick={() => iniciarEdicion(prod)}
                        style={{
                          background: "#b8956a",
                          color: "white",
                          border: "none",
                          padding: "8px 16px",
                          borderRadius: "6px",
                          cursor: "pointer",
                          marginRight: "8px",
                          fontSize: "13px",
                          fontWeight: "500",
                          transition: "all 0.3s",
                          boxShadow: "0 1px 4px rgba(184,149,106,0.25)"
                        }}
                        onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                        onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                      >
                        ✏️ Editar
                      </button>
                      <button
                        onClick={() => eliminarProducto(prod.id_producto, prod.nombre)}
                        style={{
                          background: "#8b7355",
                          color: "white",
                          border: "none",
                          padding: "8px 16px",
                          borderRadius: "6px",
                          cursor: "pointer",
                          fontSize: "13px",
                          fontWeight: "500",
                          transition: "all 0.3s",
                          boxShadow: "0 1px 4px rgba(139,115,85,0.25)"
                        }}
                        onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                        onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                      >
                        🗑️ Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
      </div>
    </div>
  );
};

export default InventoryPage;
