const express = require('express');
const router = express.Router();
const conductorController = require('../controllers/conductor.controller');

router.get('/estado/:id', conductorController.getEstado);
router.get('/historial/:id', conductorController.getHistorial);
router.put('/configuracion/:id', conductorController.actualizarConfiguracion);
router.post('/activacion/:id', conductorController.activarModo);
router.get('/descanso/:id', conductorController.getDescanso);
router.get('/ruta-segura', conductorController.getRutaSegura);

module.exports = router;