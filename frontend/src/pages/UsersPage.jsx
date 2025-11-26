import { useEffect, useState } from 'react';
import api from '../services/api';

const UsersPage = ({ darkMode }) => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editando, setEditando] = useState(null);
  const [formData, setFormData] = useState({
    nombre_negocio: '',
    email: '',
    password: '',
    plan_suscripcion: 'Basico'
  });

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    try {
      const response = await api.get('/usuarios');
      setUsuarios(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error al cargar usuarios:', error);
      alert('Error al cargar usuarios');
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editando) {
        // Actualizar usuario
        await api.put(`/usuarios/${editando.id_usuario}`, formData);
        alert('✅ Usuario actualizado correctamente');
      } else {
        // Crear nuevo usuario
        await api.post('/usuarios/registro', formData);
        alert('✅ Usuario creado correctamente');
      }
      limpiarFormulario();
      cargarUsuarios();
    } catch (error) {
      console.error('Error:', error);
      alert(error.response?.data?.error || 'Error al guardar usuario');
    }
  };

  const iniciarEdicion = (usuario) => {
    setEditando(usuario);
    setFormData({
      nombre_negocio: usuario.nombre_negocio,
      email: usuario.email,
      password: '', // No mostrar contraseña
      plan_suscripcion: usuario.plan_suscripcion
    });
  };

  const cancelarEdicion = () => {
    limpiarFormulario();
  };

  const limpiarFormulario = () => {
    setEditando(null);
    setFormData({
      nombre_negocio: '',
      email: '',
      password: '',
      plan_suscripcion: 'Basico'
    });
  };

  const eliminarUsuario = async (id, nombre) => {
    if (!confirm(`¿Estás seguro de eliminar a "${nombre}"?`)) return;
    
    try {
      await api.delete(`/usuarios/${id}`);
      alert('✅ Usuario eliminado');
      cargarUsuarios();
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.error || 'Error al eliminar usuario');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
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
        }}>👥 Gestión de Usuarios</h1>

        {/* Formulario */}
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
              {editando ? '✏️ Editar Usuario' : '➕ Agregar Nuevo Usuario'}
            </h3>
            {editando && (
              <button 
                type="button"
                onClick={cancelarEdicion}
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

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', marginBottom: '5px', color: darkMode ? '#999' : '#5c5c5c' }}>
                Nombre del Negocio *
              </label>
              <input
                name="nombre_negocio"
                placeholder="Ej: Boutique Fashion"
                value={formData.nombre_negocio}
                onChange={handleChange}
                required
                style={{
                  padding: '10px',
                  border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0',
                  borderRadius: '8px',
                  fontSize: '14px',
                  width: '100%',
                  boxSizing: 'border-box',
                  background: darkMode ? '#2d2d2d' : '#fafaf8',
                  color: darkMode ? '#e0e0e0' : '#333'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', marginBottom: '5px', color: darkMode ? '#999' : '#5c5c5c' }}>
                Email *
              </label>
              <input
                name="email"
                type="email"
                placeholder="correo@ejemplo.com"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  padding: '10px',
                  border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0',
                  borderRadius: '8px',
                  fontSize: '14px',
                  width: '100%',
                  boxSizing: 'border-box',
                  background: darkMode ? '#2d2d2d' : '#fafaf8',
                  color: darkMode ? '#e0e0e0' : '#333'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', marginBottom: '5px', color: darkMode ? '#999' : '#5c5c5c' }}>
                Contraseña {editando ? '(dejar vacío para mantener)' : '*'}
              </label>
              <input
                name="password"
                type="password"
                placeholder="******"
                value={formData.password}
                onChange={handleChange}
                required={!editando}
                style={{
                  padding: '10px',
                  border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0',
                  borderRadius: '8px',
                  fontSize: '14px',
                  width: '100%',
                  boxSizing: 'border-box',
                  background: darkMode ? '#2d2d2d' : '#fafaf8',
                  color: darkMode ? '#e0e0e0' : '#333'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', marginBottom: '5px', color: darkMode ? '#999' : '#5c5c5c' }}>
                Plan de Suscripción *
              </label>
              <select
                name="plan_suscripcion"
                value={formData.plan_suscripcion}
                onChange={handleChange}
                required
                style={{
                  padding: '10px',
                  border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0',
                  borderRadius: '8px',
                  fontSize: '14px',
                  width: '100%',
                  boxSizing: 'border-box',
                  background: darkMode ? '#2d2d2d' : '#fafaf8',
                  color: darkMode ? '#e0e0e0' : '#333'
                }}
              >
                <option value="Basico">Básico</option>
                <option value="Intermedio">Intermedio</option>
                <option value="Avanzado">Avanzado</option>
              </select>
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
            {editando ? '💾 Actualizar Usuario' : '➕ Crear Usuario'}
          </button>
        </form>

        <hr />

        {/* Lista de Usuarios */}
        {loading ? (
          <p style={{ color: darkMode ? '#999' : '#333' }}>Cargando...</p>
        ) : (
          <div>
            <h2 style={{ color: darkMode ? '#d4a574' : '#5c5c5c' }}>Lista de Usuarios ({usuarios.length})</h2>
            {usuarios.length === 0 ? (
              <p style={{ color: darkMode ? '#999' : '#333' }}>No hay usuarios registrados.</p>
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
                    <th style={{ padding: "12px" }}>ID</th>
                    <th style={{ padding: "12px" }}>Nombre del Negocio</th>
                    <th style={{ padding: "12px" }}>Email</th>
                    <th style={{ padding: "12px" }}>Plan</th>
                    <th style={{ padding: "12px" }}>Fecha Registro</th>
                    <th style={{ padding: "12px", textAlign: "center" }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {usuarios.map((user) => (
                    <tr
                      key={user.id_usuario}
                      style={{ borderBottom: darkMode ? "1px solid #404040" : "1px solid #eee" }}
                    >
                      <td style={{ padding: "10px", fontWeight: "bold", color: darkMode ? '#e0e0e0' : '#333' }}>
                        {user.id_usuario}
                      </td>
                      <td style={{ padding: "10px", fontWeight: "bold", color: darkMode ? '#e0e0e0' : '#333' }}>
                        {user.nombre_negocio}
                      </td>
                      <td style={{ padding: "10px", color: darkMode ? '#999' : "#666" }}>
                        {user.email}
                      </td>
                      <td style={{ padding: "10px", color: darkMode ? '#d4a574' : "#28a745", fontWeight: "bold" }}>
                        {user.plan_suscripcion}
                      </td>
                      <td style={{ padding: "10px", color: darkMode ? '#999' : "#6c757d" }}>
                        {new Date(user.fecha_registro).toLocaleDateString()}
                      </td>
                      <td style={{ padding: "10px", textAlign: "center" }}>
                        <button
                          onClick={() => iniciarEdicion(user)}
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
                          onClick={() => eliminarUsuario(user.id_usuario, user.nombre_negocio)}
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

export default UsersPage;
