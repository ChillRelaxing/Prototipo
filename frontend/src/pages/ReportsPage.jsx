import { useEffect, useState, useRef } from 'react';
import api from '../services/api';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, LineElement, PointElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

// Registrar componentes de Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, LineElement, PointElement, Title, Tooltip, Legend);

const ReportsPage = ({ userId, darkMode }) => {
  const [stats, setStats] = useState(null);
  const [detallesVenta, setDetallesVenta] = useState(null);
  const [ventaSeleccionadaId, setVentaSeleccionadaId] = useState(null);
  const [productos, setProductos] = useState([]);
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaFin, setFechaFin] = useState('');
  const chartRef = useRef(null);

  useEffect(() => {
    setStats(null);
    setDetallesVenta(null);
    setVentaSeleccionadaId(null);
    cargarDatos();
  }, [fechaInicio, fechaFin]);

  const cargarDatos = async () => {
    console.log('🔄 Recargando datos de reportes...');
    try {
      const resProductos = await api.get(`/productos?userId=${userId}`);
      const productosData = resProductos.data;
      setProductos(productosData);

      const resVentas = await api.get(`/ventas?userId=${userId}`);
      let ventas = resVentas.data;

      // Filtrar por fechas
      if (fechaInicio) {
        ventas = ventas.filter(v => new Date(v.fecha_venta) >= new Date(fechaInicio));
      }
      if (fechaFin) {
        const finConHora = new Date(fechaFin);
        finConHora.setHours(23, 59, 59, 999);
        ventas = ventas.filter(v => new Date(v.fecha_venta) <= finConHora);
      }

      const totalProductos = productosData.length;
      const stockTotal = productosData.reduce((sum, p) => sum + parseInt(p.stock_actual), 0);
      const valorInventario = productosData.reduce((sum, p) => sum + (parseFloat(p.precio_venta) * parseInt(p.stock_actual)), 0);
      const totalVentas = ventas.reduce((sum, v) => sum + parseFloat(v.total_venta), 0);
      const numeroVentas = ventas.length;

      const historialReciente = ventas.map(v => ({
        id_venta: v.id_venta,
        hora: new Date(v.fecha_venta).toLocaleString('es-ES', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        total_venta: parseFloat(v.total_venta).toFixed(2),
        metodo_pago: v.metodo_pago,
        fecha_original: v.fecha_venta
      }));

      setStats({
        totalProductos,
        stockTotal,
        valorInventario: valorInventario.toFixed(2),
        totalVentas: totalVentas.toFixed(2),
        numeroVentas,
        historialReciente,
        ventasPorDia: calcularVentasPorDia(ventas),
        ventasPorMetodo: calcularVentasPorMetodo(ventas)
      });
    } catch (error) {
      console.error('❌ Error al cargar datos:', error);
      alert('Error al cargar datos: ' + error.message);
    }
  };

  const calcularVentasPorDia = (ventas) => {
    const ventasPorDia = {};
    ventas.forEach(venta => {
      const fecha = new Date(venta.fecha_venta).toLocaleDateString('es-ES');
      ventasPorDia[fecha] = (ventasPorDia[fecha] || 0) + parseFloat(venta.total_venta);
    });
    return ventasPorDia;
  };

  const calcularVentasPorMetodo = (ventas) => {
    const ventasPorMetodo = {};
    ventas.forEach(venta => {
      const metodo = venta.metodo_pago || 'No especificado';
      ventasPorMetodo[metodo] = (ventasPorMetodo[metodo] || 0) + parseFloat(venta.total_venta);
    });
    return ventasPorMetodo;
  };

  const exportarPDF = () => {
    const doc = new jsPDF();
    
    doc.setFontSize(20);
    doc.setTextColor(212, 165, 116);
    doc.text('SmartStore - Reporte de Ventas', 14, 20);
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Generado: ${new Date().toLocaleString('es-ES')}`, 14, 28);
    
    if (fechaInicio || fechaFin) {
      doc.text(`Periodo: ${fechaInicio || 'Inicio'} al ${fechaFin || 'Hoy'}`, 14, 34);
    }
    
    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text('Resumen General', 14, 45);
    
    doc.setFontSize(11);
    doc.text(`Total de Productos: ${stats.totalProductos}`, 20, 53);
    doc.text(`Stock Total: ${stats.stockTotal} unidades`, 20, 60);
    doc.text(`Valor del Inventario: $${stats.valorInventario}`, 20, 67);
    doc.text(`Numero de Ventas: ${stats.numeroVentas}`, 20, 74);
    doc.text(`Total Vendido: $${stats.totalVentas}`, 20, 81);
    
    doc.setFontSize(14);
    doc.text('Historial de Ventas', 14, 95);
    
    const tableData = stats.historialReciente.map(v => [
      `#${v.id_venta}`,
      v.hora,
      `$${v.total_venta}`,
      v.metodo_pago
    ]);
    
    autoTable(doc, {
      startY: 100,
      head: [['Venta #', 'Fecha y Hora', 'Total', 'Metodo de Pago']],
      body: tableData,
      theme: 'striped',
      headStyles: { fillColor: [212, 165, 116] },
      styles: { fontSize: 9 }
    });
    
    const productosBajoStock = productos.filter(p => parseInt(p.stock_actual) < 10);
    if (productosBajoStock.length > 0) {
      const finalY = doc.lastAutoTable.finalY + 10;
      doc.setFontSize(14);
      doc.setTextColor(220, 53, 69);
      doc.text('Alerta: Productos con Stock Bajo (< 10 unidades)', 14, finalY);
      
      const stockData = productosBajoStock.map(p => [
        p.nombre,
        p.stock_actual,
        `$${p.precio_venta}`
      ]);
      
      autoTable(doc, {
        startY: finalY + 5,
        head: [['Producto', 'Stock Actual', 'Precio']],
        body: stockData,
        theme: 'striped',
        headStyles: { fillColor: [220, 53, 69] },
        styles: { fontSize: 9 }
      });
    }
    
    doc.save(`SmartStore_Reporte_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const verDetalle = async (idVenta) => {
    try {
      const res = await api.get(`/ventas/${idVenta}/detalle`);
      setDetallesVenta(res.data);
      setVentaSeleccionadaId(idVenta);
    } catch (error) {
      alert("Error al cargar detalles");
    }
  };

  if (!stats) return <h3 style={{ padding: '20px', color: darkMode ? '#999' : '#333' }}>Cargando reportes...</h3>;

  // Configuración de gráficos
  const dataVentasPorDia = {
    labels: Object.keys(stats.ventasPorDia),
    datasets: [{
      label: 'Ventas por Dia ($)',
      data: Object.values(stats.ventasPorDia),
      backgroundColor: 'rgba(212, 165, 116, 0.6)',
      borderColor: '#d4a574',
      borderWidth: 2
    }]
  };

  const dataVentasPorMetodo = {
    labels: Object.keys(stats.ventasPorMetodo),
    datasets: [{
      label: 'Ventas por Metodo de Pago ($)',
      data: Object.values(stats.ventasPorMetodo),
      backgroundColor: ['#d4a574', '#b8956a', '#8b7355', '#e8d5c4'],
      borderWidth: 2,
      borderColor: '#fff'
    }]
  };

  const dataStockProductos = {
    labels: productos.slice(0, 10).map(p => p.nombre.length > 15 ? p.nombre.substring(0, 15) + '...' : p.nombre),
    datasets: [{
      label: 'Stock Actual',
      data: productos.slice(0, 10).map(p => p.stock_actual),
      backgroundColor: 'rgba(184, 149, 106, 0.6)',
      borderColor: '#b8956a',
      borderWidth: 2
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        labels: {
          color: darkMode ? '#e0e0e0' : '#333'
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: darkMode ? '#999' : '#666'
        },
        grid: {
          color: darkMode ? '#404040' : '#e8e5e0'
        }
      },
      x: {
        ticks: {
          color: darkMode ? '#999' : '#666'
        },
        grid: {
          color: darkMode ? '#404040' : '#e8e5e0'
        }
      }
    }
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: darkMode ? '#e0e0e0' : '#333'
        }
      }
    }
  };

  return (
    <div style={{ maxWidth: '1600px', margin: '0 auto' }}>
      
      {/* ENCABEZADO CON FILTROS Y EXPORTAR */}
      <div style={{
        background: darkMode ? '#2d2d2d' : 'white',
        borderRadius: '12px',
        padding: '20px',
        boxShadow: darkMode ? '0 4px 20px rgba(0,0,0,0.5)' : '0 4px 20px rgba(0,0,0,0.1)',
        marginBottom: '25px',
        border: darkMode ? '1px solid #404040' : 'none',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '15px'
      }}>
        <h1 style={{ 
          margin: 0,
          fontSize: '28px',
          fontWeight: '700',
          color: '#d4a574'
        }}>📊 Reportes y Análisis</h1>
        
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <label style={{ 
              fontSize: '13px', 
              fontWeight: '500',
              color: darkMode ? '#e0e0e0' : '#333'
            }}>Desde:</label>
            <input 
              type="date"
              value={fechaInicio}
              onChange={(e) => setFechaInicio(e.target.value)}
              style={{
                padding: '8px 12px',
                border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0',
                borderRadius: '8px',
                fontSize: '14px',
                background: darkMode ? '#1a1a1a' : '#fafaf8',
                color: darkMode ? '#e0e0e0' : '#333'
              }}
            />
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <label style={{ 
              fontSize: '13px', 
              fontWeight: '500',
              color: darkMode ? '#e0e0e0' : '#333'
            }}>Hasta:</label>
            <input 
              type="date"
              value={fechaFin}
              onChange={(e) => setFechaFin(e.target.value)}
              style={{
                padding: '8px 12px',
                border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0',
                borderRadius: '8px',
                fontSize: '14px',
                background: darkMode ? '#1a1a1a' : '#fafaf8',
                color: darkMode ? '#e0e0e0' : '#333'
              }}
            />
          </div>
          
          {(fechaInicio || fechaFin) && (
            <button
              onClick={() => {
                setFechaInicio('');
                setFechaFin('');
              }}
              style={{
                padding: '8px 16px',
                background: '#999',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: '500',
                cursor: 'pointer'
              }}
            >
              🗑️ Limpiar
            </button>
          )}
          
          <button
            onClick={exportarPDF}
            style={{
              padding: '10px 20px',
              background: '#d4a574',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(212,165,116,0.3)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            📄 Exportar PDF
          </button>
        </div>
      </div>

      {/* TARJETAS DE ESTADÍSTICAS */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        marginBottom: '25px'
      }}>
        <div style={{
          background: darkMode ? '#2d2d2d' : 'white',
          border: darkMode ? '1px solid #404040' : 'none',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: darkMode ? '0 4px 15px rgba(0,0,0,0.3)' : '0 2px 12px rgba(212,165,116,0.15)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📦</div>
          <h3 style={{ 
            fontSize: '13px', 
            fontWeight: '500', 
            margin: '0 0 8px 0',
            color: darkMode ? '#999' : '#666'
          }}>Total Productos</h3>
          <p style={{ 
            fontSize: '32px', 
            fontWeight: '700', 
            margin: '0',
            color: '#d4a574'
          }}>{stats.totalProductos}</p>
        </div>
        
        <div style={{
          background: darkMode ? '#2d2d2d' : 'white',
          border: darkMode ? '1px solid #404040' : 'none',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: darkMode ? '0 4px 15px rgba(0,0,0,0.3)' : '0 2px 12px rgba(184,149,106,0.15)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>📊</div>
          <h3 style={{ 
            fontSize: '13px', 
            fontWeight: '500', 
            margin: '0 0 8px 0',
            color: darkMode ? '#999' : '#666'
          }}>Stock Total</h3>
          <p style={{ 
            fontSize: '32px', 
            fontWeight: '700', 
            margin: '0',
            color: '#b8956a'
          }}>{stats.stockTotal}</p>
        </div>
        
        <div style={{
          background: darkMode ? '#2d2d2d' : 'white',
          border: darkMode ? '1px solid #404040' : 'none',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: darkMode ? '0 4px 15px rgba(0,0,0,0.3)' : '0 2px 12px rgba(139,115,85,0.15)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>💰</div>
          <h3 style={{ 
            fontSize: '13px', 
            fontWeight: '500', 
            margin: '0 0 8px 0',
            color: darkMode ? '#999' : '#666'
          }}>Valor Inventario</h3>
          <p style={{ 
            fontSize: '32px', 
            fontWeight: '700', 
            margin: '0',
            color: '#8b7355'
          }}>${stats.valorInventario}</p>
        </div>
        
        <div style={{
          background: darkMode ? '#2d2d2d' : 'white',
          border: darkMode ? '1px solid #404040' : 'none',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: darkMode ? '0 4px 15px rgba(0,0,0,0.3)' : '0 2px 12px rgba(40,167,69,0.15)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>💵</div>
          <h3 style={{ 
            fontSize: '13px', 
            fontWeight: '500', 
            margin: '0 0 8px 0',
            color: darkMode ? '#999' : '#666'
          }}>Total Vendido</h3>
          <p style={{ 
            fontSize: '32px', 
            fontWeight: '700', 
            margin: '0',
            color: '#28a745'
          }}>${stats.totalVentas}</p>
        </div>
        
        <div style={{
          background: darkMode ? '#2d2d2d' : 'white',
          border: darkMode ? '1px solid #404040' : 'none',
          borderRadius: '12px',
          padding: '20px',
          boxShadow: darkMode ? '0 4px 15px rgba(0,0,0,0.3)' : '0 2px 12px rgba(108,117,125,0.15)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>🧾</div>
          <h3 style={{ 
            fontSize: '13px', 
            fontWeight: '500', 
            margin: '0 0 8px 0',
            color: darkMode ? '#999' : '#666'
          }}>Numero de Ventas</h3>
          <p style={{ 
            fontSize: '32px', 
            fontWeight: '700', 
            margin: '0',
            color: '#6c757d'
          }}>{stats.numeroVentas}</p>
        </div>
      </div>

      {/* GRÁFICOS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '25px', marginBottom: '25px' }}>
        <div style={{
          background: darkMode ? '#2d2d2d' : 'white',
          border: darkMode ? '1px solid #404040' : 'none',
          borderRadius: '12px',
          padding: '25px',
          boxShadow: darkMode ? '0 4px 20px rgba(0,0,0,0.5)' : '0 4px 20px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ 
            marginTop: 0,
            marginBottom: '20px',
            fontSize: '18px',
            fontWeight: '600',
            color: darkMode ? '#d4a574' : '#333'
          }}>📈 Ventas Diarias</h3>
          <div style={{ height: '300px' }}>
            {Object.keys(stats.ventasPorDia).length > 0 ? (
              <Bar data={dataVentasPorDia} options={chartOptions} />
            ) : (
              <p style={{ 
                textAlign: 'center', 
                color: darkMode ? '#999' : '#666',
                paddingTop: '100px'
              }}>No hay datos para mostrar</p>
            )}
          </div>
        </div>

        <div style={{
          background: darkMode ? '#2d2d2d' : 'white',
          border: darkMode ? '1px solid #404040' : 'none',
          borderRadius: '12px',
          padding: '25px',
          boxShadow: darkMode ? '0 4px 20px rgba(0,0,0,0.5)' : '0 4px 20px rgba(0,0,0,0.1)'
        }}>
          <h3 style={{ 
            marginTop: 0,
            marginBottom: '20px',
            fontSize: '18px',
            fontWeight: '600',
            color: darkMode ? '#d4a574' : '#333'
          }}>💳 Metodos de Pago</h3>
          <div style={{ height: '300px' }}>
            {Object.keys(stats.ventasPorMetodo).length > 0 ? (
              <Pie data={dataVentasPorMetodo} options={pieOptions} />
            ) : (
              <p style={{ 
                textAlign: 'center', 
                color: darkMode ? '#999' : '#666',
                paddingTop: '100px'
              }}>No hay datos para mostrar</p>
            )}
          </div>
        </div>

        <div style={{
          background: darkMode ? '#2d2d2d' : 'white',
          border: darkMode ? '1px solid #404040' : 'none',
          borderRadius: '12px',
          padding: '25px',
          boxShadow: darkMode ? '0 4px 20px rgba(0,0,0,0.5)' : '0 4px 20px rgba(0,0,0,0.1)',
          gridColumn: productos.length > 0 ? 'span 2' : 'auto'
        }}>
          <h3 style={{ 
            marginTop: 0,
            marginBottom: '20px',
            fontSize: '18px',
            fontWeight: '600',
            color: darkMode ? '#d4a574' : '#333'
          }}>📦 Stock por Producto (Top 10)</h3>
          <div style={{ height: '300px' }}>
            {productos.length > 0 ? (
              <Bar data={dataStockProductos} options={chartOptions} />
            ) : (
              <p style={{ 
                textAlign: 'center', 
                color: darkMode ? '#999' : '#666',
                paddingTop: '100px'
              }}>No hay productos registrados</p>
            )}
          </div>
        </div>
      </div>

      {/* TABLA DE VENTAS */}
      <div style={{
        background: darkMode ? '#2d2d2d' : 'white',
        border: darkMode ? '1px solid #404040' : 'none',
        boxShadow: darkMode ? '0 4px 20px rgba(0,0,0,0.5)' : '0 4px 20px rgba(0,0,0,0.1)',
        borderRadius: '12px',
        padding: '25px',
        marginBottom: '25px'
      }}>
        <h3 style={{ 
          fontSize: '20px', 
          fontWeight: '700',
          marginTop: 0,
          marginBottom: '15px',
          color: darkMode ? '#d4a574' : '#333'
        }}>🕒 Historial de Ventas</h3>
        <p style={{ color: darkMode ? '#999' : '#666', fontSize: '14px', marginBottom: '20px' }}>
          Haz clic en "Ver Detalle" para ver los productos vendidos
        </p>
        {stats.historialReciente.length === 0 ? (
          <div style={{ 
            background: darkMode ? '#404040' : 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
            padding: '30px', 
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '15px' }}>📭</div>
            <p style={{ margin: 0, color: darkMode ? '#e0e0e0' : '#333', fontSize: '16px', fontWeight: '500' }}>
              No hay ventas en el periodo seleccionado
            </p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ 
              width: '100%', 
              borderCollapse: 'separate',
              borderSpacing: '0',
              borderRadius: '8px',
              overflow: 'hidden'
            }}>
              <thead>
                <tr style={{ 
                  background: '#d4a574', 
                  color: 'white' 
                }}>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Venta #</th>
                  <th style={{ textAlign: 'left', fontWeight: '600' }}>Fecha y Hora</th>
                  <th style={{ textAlign: 'right', fontWeight: '600' }}>Total</th>
                  <th style={{ textAlign: 'center', fontWeight: '600' }}>Metodo</th>
                  <th style={{ textAlign: 'center', fontWeight: '600' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {stats.historialReciente.map((venta, idx) => (
                  <tr key={venta.id_venta} style={{ 
                    borderBottom: darkMode ? '1px solid #404040' : '1px solid #eee',
                    background: darkMode ? (idx % 2 === 0 ? '#2d2d2d' : '#252525') : (idx % 2 === 0 ? 'white' : '#fafaf8')
                  }}>
                    <td style={{ 
                      padding: '12px', 
                      fontWeight: 'bold',
                      color: darkMode ? '#d4a574' : '#333'
                    }}>#{venta.id_venta}</td>
                    <td style={{ 
                      fontSize: '14px', 
                      color: darkMode ? '#e0e0e0' : '#555'
                    }}>{venta.hora}</td>
                    <td style={{ 
                      textAlign: 'right', 
                      fontWeight: 'bold', 
                      color: '#28a745' 
                    }}>${venta.total_venta}</td>
                    <td style={{ 
                      textAlign: 'center',
                      color: darkMode ? '#999' : '#666'
                    }}>{venta.metodo_pago}</td>
                    <td style={{ textAlign: 'center' }}>
                      <button 
                        onClick={() => verDetalle(venta.id_venta)}
                        style={{ 
                          cursor: 'pointer', 
                          background: '#b8956a',
                          color: 'white', 
                          border: 'none', 
                          padding: '8px 16px',
                          borderRadius: '6px',
                          fontSize: '13px',
                          fontWeight: '500',
                          boxShadow: '0 1px 4px rgba(184,149,106,0.25)'
                        }}
                      >
                        📋 Ver Detalle
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* MODAL DE DETALLE DE VENTA */}
      {ventaSeleccionadaId && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.6)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{ 
            border: darkMode ? '1px solid #404040' : 'none',
            borderRadius: '12px', 
            padding: '0', 
            maxWidth: '600px',
            width: '90%',
            maxHeight: '80vh',
            overflowY: 'auto',
            background: darkMode ? '#2d2d2d' : 'white',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              padding: '20px',
              background: '#d4a574',
              borderRadius: '12px 12px 0 0',
              color: 'white',
              position: 'sticky',
              top: 0
            }}>
              <h3 style={{ margin: 0, fontSize: '20px', fontWeight: '600' }}>🧾 Detalle Venta #{ventaSeleccionadaId}</h3>
              <button 
                onClick={() => {
                  setVentaSeleccionadaId(null);
                  setDetallesVenta(null);
                }} 
                style={{ 
                  background: 'rgba(255,255,255,0.2)', 
                  color: 'white', 
                  border: '2px solid white', 
                  cursor: 'pointer',
                  padding: '8px 12px',
                  borderRadius: '50%',
                  fontSize: '16px',
                  fontWeight: 'bold'
                }}
              >
                ✕
              </button>
            </div>
            
            <div style={{ padding: '25px' }}>
              {detallesVenta ? (
                <>
                  <p style={{ 
                    fontSize: '14px', 
                    color: darkMode ? '#999' : '#555',
                    marginTop: 0,
                    fontWeight: '600',
                    marginBottom: '15px'
                  }}>
                    📦 Productos vendidos:
                  </p>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {detallesVenta.map((item, index) => (
                      <li key={index} style={{ 
                        marginBottom: '12px',
                        padding: '15px',
                        background: darkMode ? '#1a1a1a' : '#fafaf8',
                        borderRadius: '8px',
                        border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0'
                      }}>
                        <div style={{ 
                          fontWeight: 'bold', 
                          fontSize: '16px', 
                          marginBottom: '6px',
                          color: '#d4a574'
                        }}>
                          {item.nombre}
                        </div>
                        <div style={{ 
                          fontSize: '14px', 
                          color: darkMode ? '#999' : '#666',
                          marginBottom: '4px'
                        }}>
                          Cantidad: <strong style={{ color: darkMode ? '#e0e0e0' : '#333' }}>{item.cantidad}</strong> × ${item.precio_unitario}
                        </div>
                        <div style={{ 
                          fontSize: '16px', 
                          color: '#28a745', 
                          fontWeight: 'bold',
                          marginTop: '6px',
                          textAlign: 'right'
                        }}>
                          ${parseFloat(item.subtotal).toFixed(2)}
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div style={{ 
                    marginTop: '20px', 
                    padding: '20px', 
                    background: '#d4a574',
                    borderRadius: '8px',
                    textAlign: 'right',
                    color: 'white'
                  }}>
                    <div style={{ fontSize: '14px', marginBottom: '6px', opacity: 0.9 }}>
                      Total de la venta:
                    </div>
                    <div style={{ fontSize: '28px', fontWeight: 'bold' }}>
                      ${detallesVenta.reduce((sum, item) => sum + parseFloat(item.subtotal), 0).toFixed(2)}
                    </div>
                  </div>
                </>
              ) : (
                <p style={{ 
                  textAlign: 'center', 
                  color: darkMode ? '#999' : '#6c757d',
                  padding: '40px 0'
                }}>
                  ⏳ Cargando productos...
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportsPage;
