const express = require('express');
const router = express.Router();
const eventoController = require('../controllers/eventos.controller');

router.get('/', eventoController.listarEventos);
router.post('/nuevo', eventoController.crearEvento);
router.put('/:id/editar', eventoController.editarEvento);
router.delete('/:id/eliminar', eventoController.eliminarEvento);
router.post('/:id/inscribirse', eventoController.inscribirse);
router.delete('/:id/cancelar', eventoController.cancelarInscripcion);
router.get('/calendario', eventoController.getCalendario);

module.exports = router;
