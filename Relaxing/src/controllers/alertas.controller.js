const alertasService = require('../services/alertas.service');

exports.crearAlerta = async (req, res) => {
    try {
        const alerta = await alertasService.crearAlerta(req.body);
        res.status(201).json(alerta);
    } catch (error) {
        res.status(500).json({ message: "Error al crear alerta", error });
    }
};

exports.resolverAlerta = async (req, res) => {
    try {
        const resultado = await alertasService.resolverAlerta(req.params.id);
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ message: "Error al resolver alerta", error });
    }
};

exports.eliminarAlerta = async (req, res) => {
    try {
        const resultado = await alertasService.eliminarAlerta(req.params.id);
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar alerta", error });
    }
};

exports.verHistorial = async (req, res) => {
    try {
        const historial = await alertasService.verHistorial(req.params.userId);
        res.status(200).json(historial);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener historial de alertas", error });
    }
};
