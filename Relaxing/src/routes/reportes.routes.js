const express = require('express');
const router = express.Router();
const reportesController = require('../controllers/reportes.controller');

// Generar un nuevo reporte
router.post('/nuevo', reportesController.nuevo);

// Editar un reporte
router.put('/:id/editar', reportesController.editar);

// Eliminar un reporte
router.delete('/:id/eliminar', reportesController.eliminar);

// Ver detalles de un reporte
router.get('/:id/detalles', reportesController.detalles);

// Descargar reporte
router.get('/descargar/:id', reportesController.descargar);

module.exports = router;
