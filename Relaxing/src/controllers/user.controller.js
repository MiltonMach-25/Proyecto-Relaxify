const userService = require('../services/user.service');

// Listar todos los usuarios
exports.listarUsuarios = async (req, res) => {
    try {
        const usuarios = await userService.listarUsuarios();
        res.status(200).json(usuarios);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener usuarios", error });
    }
};

// Consultar perfil de usuario
exports.perfilUsuario = async (req, res) => {
    try {
        const usuario = await userService.perfilUsuario(req.params.id);
        if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });
        res.status(200).json(usuario);
    } catch (error) {
        res.status(500).json({ message: "Error al consultar perfil", error });
    }
};

// Actualizar usuario
exports.actualizarUsuario = async (req, res) => {
    try {
        const actualizado = await userService.actualizarUsuario(req.params.id, req.body);
        if (!actualizado) return res.status(404).json({ message: "Usuario no encontrado" });
        res.status(200).json({ message: "Usuario actualizado correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar usuario", error });
    }
};

// Eliminar usuario
exports.eliminarUsuario = async (req, res) => {
    try {
        const eliminado = await userService.eliminarUsuario(req.params.id);
        if (!eliminado) return res.status(404).json({ message: "Usuario no encontrado" });
        res.status(200).json({ message: "Usuario eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al eliminar usuario", error });
    }
};

// Ver preferencias de usuario
exports.verPreferencias = async (req, res) => {
    try {
        const preferencias = await userService.verPreferencias(req.params.id);
        res.status(200).json(preferencias);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener preferencias", error });
    }
};

// Configurar notificaciones
exports.configurarNotificaciones = async (req, res) => {
    try {
        const actualizado = await userService.configurarNotificaciones(req.params.id, req.body.notificaciones);
        if (!actualizado) return res.status(404).json({ message: "Usuario no encontrado" });
        res.status(200).json({ message: "Notificaciones actualizadas" });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar notificaciones", error });
    }
};

// Ver conexiones
exports.verConexiones = async (req, res) => {
    try {
        const conexiones = await userService.verConexiones(req.params.id);
        res.status(200).json(conexiones);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener conexiones", error });
    }
};

// Actualizar estado visible
exports.cambiarEstado = async (req, res) => {
    try {
        const actualizado = await userService.cambiarEstado(req.params.id, req.body.estado);
        if (!actualizado) return res.status(404).json({ message: "Usuario no encontrado" });
        res.status(200).json({ message: "Estado actualizado correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al actualizar estado", error });
    }
};
