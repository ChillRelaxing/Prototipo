const pool = require('../config/db');

// REGISTRAR UN NUEVO USUARIO (Dueño de tienda)
const registerUser = async (req, res) => {
  try {
    const { nombre_negocio, email, password, plan } = req.body;
    
    // Validamos datos
    if (!nombre_negocio || !email || !password) {
      return res.status(400).json({ error: "Faltan datos obligatorios" });
    }

    const query = `
      INSERT INTO usuarios (nombre_negocio, email, password, plan_suscripcion)
      VALUES ($1, $2, $3, $4)
      RETURNING id_usuario, nombre_negocio, plan_suscripcion`;
      
    // Si no envían plan, por defecto será 'Basico' (definido en BD)
    const values = [nombre_negocio, email, password, plan || 'Basico'];
    
    const result = await pool.query(query, values);
    res.status(201).json({ message: "Usuario registrado", user: result.rows[0] });

  } catch (error) {
    console.error(error);
    if (error.code === '23505') { // Código de error de Postgres para "Email duplicado"
      return res.status(400).json({ error: "El correo ya está registrado" });
    }
    res.status(500).json({ error: "Error en el servidor" });
  }
};

// INICIAR SESIÓN (Login)
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const query = 'SELECT * FROM usuarios WHERE email = $1';
    const result = await pool.query(query, [email]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const user = result.rows[0];

    // Validación simple de contraseña
    if (user.password !== password) {
      return res.status(401).json({ error: "Contraseña incorrecta" });
    }

    // Retornamos los datos del usuario para guardarlos en el Frontend
    res.json({ 
      success: true, 
      user: { 
        id_usuario: user.id_usuario, 
        nombre: user.nombre_negocio,
        plan: user.plan_suscripcion 
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error de servidor" });
  }
};

// OBTENER TODOS LOS USUARIOS
const getAllUsers = async (req, res) => {
  try {
    const query = 'SELECT id_usuario, nombre_negocio, email, plan_suscripcion, fecha_registro FROM usuarios ORDER BY fecha_registro DESC';
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener usuarios" });
  }
};

// OBTENER UN USUARIO POR ID
const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const query = 'SELECT id_usuario, nombre_negocio, email, plan_suscripcion, fecha_registro FROM usuarios WHERE id_usuario = $1';
    const result = await pool.query(query, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener usuario" });
  }
};

// ACTUALIZAR USUARIO
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre_negocio, email, password, plan_suscripcion } = req.body;
    
    // Construir query dinámicamente
    let query = 'UPDATE usuarios SET ';
    const values = [];
    let paramCount = 1;
    
    if (nombre_negocio) {
      query += `nombre_negocio = $${paramCount}, `;
      values.push(nombre_negocio);
      paramCount++;
    }
    
    if (email) {
      query += `email = $${paramCount}, `;
      values.push(email);
      paramCount++;
    }
    
    if (password) {
      query += `password = $${paramCount}, `;
      values.push(password);
      paramCount++;
    }
    
    if (plan_suscripcion) {
      query += `plan_suscripcion = $${paramCount}, `;
      values.push(plan_suscripcion);
      paramCount++;
    }
    
    // Remover última coma
    query = query.slice(0, -2);
    
    query += ` WHERE id_usuario = $${paramCount} RETURNING id_usuario, nombre_negocio, email, plan_suscripcion`;
    values.push(id);
    
    const result = await pool.query(query, values);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    
    res.json({ message: "Usuario actualizado", user: result.rows[0] });
  } catch (error) {
    console.error(error);
    if (error.code === '23505') {
      return res.status(400).json({ error: "El correo ya está en uso por otro usuario" });
    }
    res.status(500).json({ error: "Error al actualizar usuario" });
  }
};

// ELIMINAR USUARIO
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Verificar si el usuario tiene datos relacionados
    const checkQuery = 'SELECT COUNT(*) FROM productos WHERE id_usuario = $1';
    const checkResult = await pool.query(checkQuery, [id]);
    
    if (parseInt(checkResult.rows[0].count) > 0) {
      return res.status(400).json({ 
        error: "No se puede eliminar el usuario porque tiene productos asociados. Elimine primero sus productos." 
      });
    }
    
    const query = 'DELETE FROM usuarios WHERE id_usuario = $1 RETURNING id_usuario, nombre_negocio';
    const result = await pool.query(query, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    
    res.json({ message: "Usuario eliminado correctamente", user: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al eliminar usuario" });
  }
};

module.exports = { 
  registerUser, 
  loginUser, 
  getAllUsers, 
  getUserById, 
  updateUser, 
  deleteUser 
};
