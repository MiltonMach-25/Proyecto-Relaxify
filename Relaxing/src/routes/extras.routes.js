const express = require('express');
const router = express.Router();
const extrasController = require('../controllers/extras.controller');

// Acceder a configuraciones avanzadas
router.get('/configuracion', extrasController.getConfiguracion);

// Centro de ayuda y soporte
router.get('/ayuda', extrasController.getAyuda);

// Enviar consulta a soporte
router.post('/contacto', extrasController.consultaData);

// Ver políticas de privacidad
router.get('/politicas', extrasController.getPoliticas);

// Ver términos y condiciones
router.get('/terminos', extrasController.getTerminos);

// Ver actualizaciones recientes
router.get('/actualizaciones', extrasController.getActualizaciones);

module.exports = router;
