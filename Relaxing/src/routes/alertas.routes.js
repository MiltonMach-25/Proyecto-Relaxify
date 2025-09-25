const express = require('express');
const router = express.Router();
const alertasController = require('../controllers/alertas.controller');

router.post('/', alertasController.crearAlerta);
router.put('/:id/resolver', alertasController.resolverAlerta);
router.delete('/:id', alertasController.eliminarAlerta);
router.get('/historial/:userId', alertasController.verHistorial);

module.exports = router;
