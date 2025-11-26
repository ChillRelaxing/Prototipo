const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// POST http://localhost:3000/api/usuarios/registro
router.post('/registro', userController.registerUser);

// POST http://localhost:3000/api/usuarios/login
router.post('/login', userController.loginUser);

// GET http://localhost:3000/api/usuarios - Obtener todos los usuarios
router.get('/', userController.getAllUsers);

// GET http://localhost:3000/api/usuarios/:id - Obtener usuario por ID
router.get('/:id', userController.getUserById);

// PUT http://localhost:3000/api/usuarios/:id - Actualizar usuario
router.put('/:id', userController.updateUser);

// DELETE http://localhost:3000/api/usuarios/:id - Eliminar usuario
router.delete('/:id', userController.deleteUser);

module.exports = router;
