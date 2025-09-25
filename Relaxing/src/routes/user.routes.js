const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');

// Rutas de usuario
router.get('/', userController.listarUsuarios);
router.get('/:id', userController.perfilUsuario);
router.put('/:id', userController.actualizarUsuario);
router.delete('/:id', userController.eliminarUsuario);
router.get('/:id/preferencias', userController.verPreferencias);
router.put('/:id/notificaciones', userController.configurarNotificaciones);
router.get('/:id/conexiones', userController.verConexiones);
router.put('/:id/estado', userController.cambiarEstado);

module.exports = router;
