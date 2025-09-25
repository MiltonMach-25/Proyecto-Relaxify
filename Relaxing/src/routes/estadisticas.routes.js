const express = require('express');
const router = express.Router();
const estadisticasController = require('../controllers/estadisticas.controller');

// Estadísticas de estrés
router.get('/estres', estadisticasController.getEstres);
router.get('/usuarios', estadisticasController.getUsuarios);
router.get('/usuario/:id', estadisticasController.getUsuario);
router.get('/globales', estadisticasController.getGlobales);

// Reportes
router.post('/reportes/nuevo', estadisticasController.crearReporte);
router.put('/reportes/:id/editar', estadisticasController.editarReporte);
router.delete('/reportes/:id/eliminar', estadisticasController.eliminarReporte);
router.get('/reportes/:id/detalles', estadisticasController.getReporte);
router.get('/reportes/descargar/:id', estadisticasController.descargarReporte);

module.exports = router;
