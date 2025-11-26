import { useState } from 'react';
import InventoryPage from './pages/InventoryPage';
import SalesPage from './pages/SalesPage';
import RegisterPage from './pages/RegisterPage';
import ReportsPage from './pages/ReportsPage';
import UsersPage from './pages/UsersPage';

function App() {
  const [pagina, setPagina] = useState('login');
  const [usuario, setUsuario] = useState(null); // Guardar datos del usuario logueado
  const [darkMode, setDarkMode] = useState(false); // Estado para modo oscuro

  // Función para manejar el login exitoso
  const handleLogin = (userData) => {
    setUsuario(userData);
    setPagina('inventario'); // Redirigir al inventario después del login
  };

  // Función para cerrar sesión
  const handleLogout = () => {
    setUsuario(null);
    setPagina('login');
  };

  // Si no hay usuario logueado, mostrar Login/Registro
  if (!usuario) {
    return (
      <div style={{ minHeight: '100vh', background: darkMode ? '#1a1a1a' : '#f5f5f5' }}>
        <div style={{ padding: '20px', background: darkMode ? '#2d2d2d' : '#d4a574', color: 'white', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
            <h1 style={{ margin: 0 }}>🏪 SmartStore - Sistema de Gestión</h1>
            <button
              onClick={() => setDarkMode(!darkMode)}
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: '1px solid white',
                color: 'white',
                padding: '8px 16px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '18px'
              }}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
        
        <div style={{ maxWidth: '400px', margin: '50px auto' }}>
          {pagina === 'login' ? (
            <LoginForm onLoginSuccess={handleLogin} onSwitchToRegister={() => setPagina('registro')} darkMode={darkMode} />
          ) : (
            <RegisterPage onSwitchToLogin={() => setPagina('login')} darkMode={darkMode} />
          )}
        </div>
      </div>
    );
  }

  // Si hay usuario logueado, mostrar el sistema completo
  return (
    <div style={{ minHeight: '100vh', background: darkMode ? '#1a1a1a' : '#f5f5f0' }}>
      {/* Barra de Navegación */}
      <nav style={{ 
        padding: '20px 40px', 
        background: darkMode ? '#2d2d2d' : 'white',
        boxShadow: darkMode ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.06)',
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: darkMode ? '1px solid #404040' : '1px solid #e8e5e0'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '35px' }}>
          <h2 style={{ 
            margin: 0, 
            color: darkMode ? '#d4a574' : '#d4a574',
            fontSize: '24px',
            fontWeight: 'bold'
          }}>🏪 SmartStore</h2>
          <button 
            onClick={() => setPagina('inventario')}
            style={navButtonStyle(pagina === 'inventario')}
          >
            📦 Inventario
          </button>
          <button 
            onClick={() => setPagina('ventas')}
            style={navButtonStyle(pagina === 'ventas')}
          >
            💰 Ventas
          </button>
          <button 
            onClick={() => setPagina('reportes')}
            style={navButtonStyle(pagina === 'reportes')}
          >
            📊 Reportes
          </button>
          <button 
            onClick={() => setPagina('usuarios')}
            style={navButtonStyle(pagina === 'usuarios')}
          >
            👥 Usuarios
          </button>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              background: darkMode ? '#404040' : '#f5f5f0',
              border: darkMode ? '1px solid #555' : '1px solid #e8e5e0',
              color: darkMode ? '#d4a574' : '#5c5c5c',
              padding: '10px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '18px',
              transition: 'all 0.3s'
            }}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
          <div style={{
            background: darkMode ? '#404040' : '#f5f5f0',
            padding: '10px 20px',
            borderRadius: '8px',
            color: darkMode ? '#d4a574' : '#5c5c5c',
            fontWeight: '500',
            border: darkMode ? '1px solid #555' : '1px solid #e8e5e0'
          }}>
            👤 {usuario.nombre}
          </div>
          <button 
            onClick={handleLogout}
            style={{ 
              background: '#8b7355', 
              color: 'white', 
              border: 'none', 
              padding: '10px 20px', 
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '500',
              transition: 'all 0.3s',
              boxShadow: '0 2px 6px rgba(139,115,85,0.25)'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            🚪 Cerrar Sesión
          </button>
        </div>
      </nav>

      {/* Contenido de la página */}
      <div style={{ padding: '30px', minHeight: 'calc(100vh - 84px)' }}>
        {pagina === 'inventario' && <InventoryPage key="inventario" userId={usuario.id_usuario} darkMode={darkMode} />}
        {pagina === 'ventas' && <SalesPage key="ventas" userId={usuario.id_usuario} darkMode={darkMode} />}
        {pagina === 'reportes' && <ReportsPage key={`reportes-${Date.now()}`} userId={usuario.id_usuario} darkMode={darkMode} />}
        {pagina === 'usuarios' && <UsersPage key="usuarios" darkMode={darkMode} />}
      </div>
    </div>
  );
}

// Componente de Login
function LoginForm({ onLoginSuccess, onSwitchToRegister, darkMode }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const response = await fetch('http://localhost:3000/api/usuarios/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        onLoginSuccess(data.user);
      } else {
        setError(data.error || 'Error al iniciar sesión');
      }
    } catch (err) {
      setError('No se pudo conectar con el servidor');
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
      <h2 style={{ textAlign: 'center', marginBottom: '20px', color: darkMode ? '#d4a574' : '#5c5c5c' }}>🔐 Iniciar Sesión</h2>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="email" 
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{
            ...inputStyle,
            background: darkMode ? '#1a1a1a' : '#fafaf8',
            color: darkMode ? '#e0e0e0' : '#333',
            border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0'
          }}
        />
        <input 
          type="password" 
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            ...inputStyle,
            background: darkMode ? '#1a1a1a' : '#fafaf8',
            color: darkMode ? '#e0e0e0' : '#333',
            border: darkMode ? '1px solid #404040' : '1px solid #e8e5e0'
          }}
        />
        
        {error && <p style={{ color: darkMode ? '#ff6b6b' : 'red', margin: 0 }}>{error}</p>}
        
        <button type="submit" style={primaryButtonStyle}>
          Entrar
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '20px', color: darkMode ? '#999' : '#5c5c5c' }}>
        ¿No tienes cuenta? 
        <button 
          onClick={onSwitchToRegister}
          style={{ 
            background: 'none', 
            border: 'none', 
            color: '#d4a574', 
            cursor: 'pointer',
            textDecoration: 'underline',
            marginLeft: '5px',
            fontWeight: '600'
          }}
        >
          Regístrate aquí
        </button>
      </p>
    </div>
  );
}

// Estilos reutilizables
const navButtonStyle = (active) => ({
  background: active ? '#d4a574' : 'white',
  color: active ? 'white' : '#5c5c5c',
  border: active ? 'none' : '1px solid #e8e5e0',
  padding: '10px 20px',
  borderRadius: '8px',
  cursor: 'pointer',
  fontSize: '15px',
  fontWeight: '500',
  transition: 'all 0.3s',
  boxShadow: active ? '0 2px 8px rgba(212,165,116,0.3)' : '0 1px 3px rgba(0,0,0,0.08)'
});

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

const formContainerStyle = {
  background: 'white',
  padding: '40px',
  borderRadius: '12px',
  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  border: '1px solid #e8e5e0'
};

export default App;