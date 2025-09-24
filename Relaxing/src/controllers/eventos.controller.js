const eventoService = require('../services/eventos.service');

// Listar eventos
exports.listarEventos = async (req, res) => {
    try {
        const lista = await eventoService.listarEventos();
        res.status(200).json(lista);
    } catch (error) {
        res.status(500).json({ message: "Error al listar eventos", error });
    }
};

// Crear evento
exports.crearEvento = async (req, res) => {
    try {
        const nuevo = await eventoService.crearEvento(req.body);
        res.status(201).json(nuevo);
    } catch (error) {
        res.status(500).json({ message: "Error al crear evento", error });
    }
};

// Editar evento
exports.editarEvento = async (req, res) => {
    try {
        const actualizado = await eventoService.editarEvento(req.params.id, req.body);
        if (!actualizado) {
            return res.status(404).json({ message: "Evento no encontrado" });
        }
        res.status(200).json({ message: "Evento actualizado correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al editar evento", error });
    }
};

// Eliminar evento
exports.eliminarEvento = async (req, res) => {
    try {
        const eliminado = await eventoService.eliminarEvento(req.params.id);
        if (!eliminado) {
            return res.status(404).json({ message: "Evento no encontrado" });
        }
        res.status(200).json({ message: "Evento eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar evento", error });
    }
};

// Inscribirse a un evento
exports.inscribirse = async (req, res) => {
    try {
        const inscrito = await eventoService.inscribirse(req.params.id, req.body.userId);
        res.status(200).json(inscrito);
    } catch (error) {
        res.status(500).json({ message: "Error al inscribirse", error });
    }
};

// Cancelar inscripción
exports.cancelarInscripcion = async (req, res) => {
    try {
        const cancelado = await eventoService.cancelarInscripcion(req.params.id, req.body.userId);
        res.status(200).json({ cancelado });
    } catch (error) {
        res.status(500).json({ message: "Error al cancelar inscripción", error });
    }
};

// Ver calendario
exports.getCalendario = async (req, res) => {
    try {
        const calendario = await eventoService.getCalendario();
        res.status(200).json(calendario);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener calendario", error });
    }
};
