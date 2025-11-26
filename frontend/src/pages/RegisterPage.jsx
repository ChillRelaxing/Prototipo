import { useState } from 'react';
import api from '../services/api';

const RegisterPage = ({ onSwitchToLogin, darkMode }) => {
  const [formData, setFormData] = useState({
    nombre_negocio: '',
    email: '',
    password: '',
    plan: 'Basico'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/usuarios/registro', formData);
      alert(`✅ Bienvenido ${res.data.user.nombre_negocio}. Ahora inicia sesión.`);
      onSwitchToLogin(); // Redirigir al login después de registrarse
    } catch (error) {
      alert(error.response?.data?.error || "Error al registrar");
    }
  };

  return (
    <div style={{ 
      background: darkMode ? '#2d2d2d' : 'white', 
      padding: '30px', 
      borderRadius: '12px', 
      boxShadow: darkMode ? '0 4px 20px rgba(0,0,0,0.5)' : '0 4px 20px rgba(0,0,0,0.08)',
      border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0'
    }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#d4a574' }}>📝 Registro de Negocio</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          placeholder="Nombre de tu Tienda" 
          value={formData.nombre_negocio}
          onChange={e => setFormData({...formData, nombre_negocio: e.target.value})} 
          required 
          style={{...inputStyle, background: darkMode ? '#1a1a1a' : '#fafaf8', color: darkMode ? '#e0e0e0' : '#333', border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0'}}
        />
        <input 
          type="email" 
          placeholder="Correo Electrónico" 
          value={formData.email}
          onChange={e => setFormData({...formData, email: e.target.value})} 
          required 
          style={{...inputStyle, background: darkMode ? '#1a1a1a' : '#fafaf8', color: darkMode ? '#e0e0e0' : '#333', border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0'}}
        />
        <input 
          type="password" 
          placeholder="Contraseña" 
          value={formData.password}
          onChange={e => setFormData({...formData, password: e.target.value})} 
          required 
          style={{...inputStyle, background: darkMode ? '#1a1a1a' : '#fafaf8', color: darkMode ? '#e0e0e0' : '#333', border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0'}}
        />
        
        <label style={{ fontWeight: 'bold', color: darkMode ? '#999' : '#333' }}>Selecciona tu Plan:</label>
        <select 
          value={formData.plan}
          onChange={e => setFormData({...formData, plan: e.target.value})}
          style={{...inputStyle, background: darkMode ? '#1a1a1a' : '#fafaf8', color: darkMode ? '#e0e0e0' : '#333', border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0'}}
        >
          <option value="Basico">Básico (Gestión Simple)</option>
          <option value="Intermedio">Intermedio (Soporte Extra)</option>
          <option value="Avanzado">Avanzado (Reportes Full)</option>
        </select>

        <button type="submit" style={primaryButtonStyle}>
          Registrarme
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '20px', color: '#5c5c5c' }}>
        ¿Ya tienes cuenta? 
        <button 
          onClick={onSwitchToLogin}
          style={{ 
            background: 'none', 
            border: 'none', 
            color: '#d4a574', 
            cursor: 'pointer',
            textDecoration: 'underline',
            marginLeft: '5px'
          }}
        >
          Inicia sesión aquí
        </button>
      </p>
    </div>
  );
};

const inputStyle = {
  padding: '12px',
  fontSize: '14px',
  border: '1px solid #e8e5e0',
  borderRadius: '8px',
  background: '#fafaf8'
};

const primaryButtonStyle = {
  padding: '12px',
  background: '#d4a574',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  fontSize: '16px',
  fontWeight: '600',
  cursor: 'pointer',
  boxShadow: '0 2px 8px rgba(212,165,116,0.3)',
  transition: 'all 0.3s'
};

export default RegisterPage;
