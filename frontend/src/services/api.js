import axios from 'axios';

// Creamos una instancia de Axios con la URL base de tu backend
const api = axios.create({
  baseURL: 'http://localhost:3000/api', // Apunta a tu servidor Node.js
  timeout: 5000, // Si tarda más de 5 segundos, cancela
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
