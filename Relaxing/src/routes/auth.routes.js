const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

// Rutas de autenticación
router.post('/registro', authController.registrar);
router.post('/login', authController.login);
router.post('/logout/:id', authController.logout);
router.post('/recuperar', authController.recuperar);
router.get('/verificar/:id', authController.verificar);
router.get('/token/:id', authController.token);
router.get('/dispositivos/:id', authController.dispositivos);
router.delete('/desvincular/:id', authController.desvincular);

module.exports = router;
