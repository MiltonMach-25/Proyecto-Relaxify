const express = require('express');
const router = express.Router();
const datosController = require('../controllers/datos.controller');

// Endpoints REST
router.get('/', datosController.listarDatos);
router.post('/subir', datosController.subirDatos);
router.put('/:id/editar', datosController.editarDato);
router.delete('/:id/eliminar', datosController.deleteDato);
router.get('/analisis/:id', datosController.getAnalisis);
router.get('/ritmo/:id', datosController.getRitmo);
router.get('/comparar/:id', datosController.compararDatos);
router.get('/tendencias/:id', datosController.getTendencias);
router.get('/recomendaciones/:id', datosController.getRecomendaciones);
router.get('/exportar/:id', datosController.exportarDatos);

module.exports = router;
