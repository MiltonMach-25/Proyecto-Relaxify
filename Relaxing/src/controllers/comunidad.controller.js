const comunidadService = require('../services/comunidad.service');

// Acceder a la comunidad
exports.verComunidad = async (req, res) => {
    try {
        const data = await comunidadService.verComunidad();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ message: "Error al acceder a la comunidad", error });
    }
};

// Crear una publicación
exports.crearPublicacion = async (req, res) => {
    try {
        const publicacion = await comunidadService.crearPublicacion(req.body);
        res.status(201).json(publicacion);
    } catch (error) {
        res.status(500).json({ message: "Error al crear publicación", error });
    }
};

// Ver comentarios
exports.verComentarios = async (req, res) => {
    try {
        const comentarios = await comunidadService.verComentarios(req.params.id);
        res.status(200).json(comentarios);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener comentarios", error });
    }
};

// Ver grupos
exports.verGrupos = async (req, res) => {
    try {
        const grupos = await comunidadService.verGrupos();
        res.status(200).json(grupos);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener grupos", error });
    }
};

// Unirse a un grupo
exports.unirse = async (req, res) => {
    try {
        const resultado = await comunidadService.unirse(req.params.id, req.body.usuarioId);
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ message: "Error al unirse al grupo", error });
    }
};

// Salir de un grupo
exports.salir = async (req, res) => {
    try {
        const resultado = await comunidadService.salir(req.params.id, req.body.usuarioId);
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ message: "Error al salir del grupo", error });
    }
};

// Reaccionar
exports.reaccionar = async (req, res) => {
    try {
        const resultado = await comunidadService.reaccionar(
            req.params.id,
            req.body.usuarioId,
            req.body.tipoReaccion
        );
        res.status(200).json(resultado);
    } catch (error) {
        res.status(500).json({ message: "Error al reaccionar", error });
    }
};

// Ver mensajes
exports.verMensajes = async (req, res) => {
    try {
        const mensajes = await comunidadService.verMensajes(req.params.usuarioId);
        res.status(200).json(mensajes);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener mensajes", error });
    }
};
