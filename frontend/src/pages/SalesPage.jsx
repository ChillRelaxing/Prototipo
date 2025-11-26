import { useEffect, useState } from 'react';
import api from '../services/api';

const SalesPage = ({ userId, darkMode }) => {
  const [productos, setProductos] = useState([]);
  const [carrito, setCarrito] = useState([]);
  
  // 1. Cargar productos al iniciar
  useEffect(() => {
    api.get(`/productos?userId=${userId}`)
      .then(res => setProductos(res.data))
      .catch(err => console.error(err));
  }, [userId]);

  // 2. Función para agregar al carrito
  const agregarAlCarrito = (producto) => {
    // Si ya está en el carrito, aumentamos la cantidad
    const existe = carrito.find(item => item.id_producto === producto.id_producto);
    
    if (existe) {
      setCarrito(carrito.map(item => 
        item.id_producto === producto.id_producto 
        ? { ...item, cantidad: item.cantidad + 1 } 
        : item
      ));
    } else {
      // Si no existe, lo agregamos con cantidad 1
      setCarrito([...carrito, { ...producto, cantidad: 1, precio: producto.precio_venta }]);
    }
  };

  // 3. Calcular Total
  const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);

  // 4. Enviar Venta al Backend
  const procesarVenta = async () => {
    if (carrito.length === 0) return alert("El carrito está vacío");

    try {
      const payload = {
        userId: userId,
        products: carrito // Enviamos el array del carrito
      };
      
      await api.post('/ventas', payload);
      alert(`✅ Venta realizada por $${total.toFixed(2)}`);
      setCarrito([]); // Limpiar carrito
      // Recargar productos para ver el stock actualizado
      const res = await api.get(`/productos?userId=${userId}`); 
      setProductos(res.data);
    } catch (error) {
      console.error(error);
      alert("❌ Error al procesar la venta");
    }
  };

  return (
    <div style={{ display: 'flex', gap: '25px', maxWidth: '1400px', margin: '0 auto' }}>
      {/* COLUMNA IZQUIERDA: PRODUCTOS DISPONIBLES */}
      <div style={{ 
        flex: 2,
        background: darkMode ? '#2d2d2d' : 'white',
        borderRadius: '20px',
        padding: '30px',
        boxShadow: darkMode ? '0 10px 40px rgba(0,0,0,0.5)' : '0 10px 40px rgba(0,0,0,0.1)',
        border: darkMode ? '1px solid #404040' : 'none'
      }}>
        <h2 style={{
          fontSize: '28px',
          fontWeight: '700',
          color: '#d4a574',
          marginBottom: '20px'
        }}>🏪 Productos Disponibles</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '15px' }}>
          {productos.map(p => (
            <div 
              key={p.id_producto} 
              onClick={() => p.stock_actual > 0 && agregarAlCarrito(p)}
              style={{ 
                border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0',
                padding: '18px',
                cursor: p.stock_actual > 0 ? 'pointer' : 'not-allowed',
                background: p.stock_actual > 0 
                  ? (darkMode ? '#1a1a1a' : 'white')
                  : (darkMode ? '#2d2d2d' : '#f5f5f0'),
                borderRadius: '12px',
                textAlign: 'center',
                transition: 'all 0.3s',
                boxShadow: darkMode ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.06)',
                opacity: p.stock_actual > 0 ? 1 : 0.5
              }}
              onMouseOver={(e) => p.stock_actual > 0 && (e.currentTarget.style.transform = 'translateY(-5px)')}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <h4 style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: '600', color: darkMode ? '#e0e0e0' : '#333' }}>{p.nombre}</h4>
              <p style={{ margin: '5px 0', fontSize: '20px', fontWeight: '700', color: '#d4a574' }}>${p.precio_venta}</p>
              <small style={{ 
                fontSize: '13px', 
                color: p.stock_actual > 0 ? '#28a745' : '#dc3545',
                fontWeight: '500'
              }}>Stock: {p.stock_actual}</small>
            </div>
          ))}
        </div>
      </div>

      {/* COLUMNA DERECHA: CARRITO / TICKET */}
      <div style={{ 
        flex: 1, 
        background: darkMode ? '#2d2d2d' : 'white',
        padding: '30px', 
        borderRadius: '20px',
        boxShadow: darkMode ? '0 10px 40px rgba(0,0,0,0.5)' : '0 10px 40px rgba(0,0,0,0.1)',
        position: 'sticky',
        top: '20px',
        height: 'fit-content',
        border: darkMode ? '1px solid #404040' : 'none'
      }}>
        <h2 style={{
          fontSize: '24px',
          fontWeight: '700',
          color: '#d4a574',
          marginBottom: '20px'
        }}>🛍️ Ticket de Venta</h2>
        {carrito.length === 0 ? <p style={{ color: darkMode ? '#999' : '#666' }}>Seleccione productos...</p> : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {carrito.map((item, index) => (
              <li key={index} style={{ borderBottom: darkMode ? '1px solid #404040' : '1px solid #ccc', padding: '5px 0', color: darkMode ? '#e0e0e0' : '#333' }}>
                {item.nombre} (x{item.cantidad}) - <b style={{ color: darkMode ? '#d4a574' : '#333' }}>${(item.precio * item.cantidad).toFixed(2)}</b>
              </li>
            ))}
          </ul>
        )}
        <h3 style={{ color: darkMode ? '#d4a574' : '#333' }}>Total: ${total.toFixed(2)}</h3>
        <button 
          onClick={procesarVenta}
          disabled={carrito.length === 0}
          style={{ 
            width: '100%', 
            padding: '18px', 
            background: carrito.length > 0 
              ? '#d4a574'
              : '#ccc',
            color: 'white', 
            fontSize: '20px', 
            fontWeight: '700',
            border: 'none', 
            cursor: carrito.length > 0 ? 'pointer' : 'not-allowed',
            borderRadius: '8px',
            marginTop: '15px',
            boxShadow: carrito.length > 0 ? '0 2px 8px rgba(212,165,116,0.4)' : 'none',
            transition: 'all 0.3s'
          }}
          onMouseOver={(e) => carrito.length > 0 && (e.target.style.transform = 'translateY(-3px)')}
          onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
        >
          💵 COBRAR ${total.toFixed(2)}
        </button>
      </div>
    </div>
  );
};

export default SalesPage;
