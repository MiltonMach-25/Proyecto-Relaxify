const authService = require('../services/auth.service');

// Registrar usuario
exports.registrar = async (req, res) => {
    try {
        const usuario = await authService.registrar(req.body);
        res.status(201).json(usuario);
    } catch (error) {
        res.status(500).json({ message: "Error al registrar usuario", error });
    }
};

// Iniciar sesión
exports.login = async (req, res) => {
    try {
        const usuario = await authService.login(req.body);
        if (!usuario) return res.status(401).json({ message: "Credenciales inválidas" });
        res.status(200).json({ message: "Inicio de sesión exitoso", usuario });
    } catch (error) {
        res.status(500).json({ message: "Error al iniciar sesión", error });
    }
};

// Cerrar sesión
exports.logout = async (req, res) => {
    try {
        const cerrado = await authService.logout(req.params.id);
        if (!cerrado) return res.status(404).json({ message: "Usuario no encontrado" });
        res.status(200).json({ message: "Sesión cerrada correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al cerrar sesión", error });
    }
};

// Recuperar cuenta
exports.recuperar = async (req, res) => {
    try {
        const usuario = await authService.recuperar(req.body.correo);
        if (!usuario) return res.status(404).json({ message: "Correo no registrado" });
        res.status(200).json(usuario);
    } catch (error) {
        res.status(500).json({ message: "Error al recuperar cuenta", error });
    }
};

// Verificar cuenta
exports.verificar = async (req, res) => {
    try {
        const usuario = await authService.verificar(req.params.id);
        if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });
        res.status(200).json(usuario);
    } catch (error) {
        res.status(500).json({ message: "Error al verificar cuenta", error });
    }
};

// Obtener token
exports.token = async (req, res) => {
    try {
        const token = await authService.token(req.params.id);
        if (!token) return res.status(404).json({ message: "Token no encontrado" });
        res.status(200).json(token);
    } catch (error) {
        res.status(500).json({ message: "Error al generar token", error });
    }
};

// Ver dispositivos
exports.dispositivos = async (req, res) => {
    try {
        const dispositivos = await authService.dispositivos(req.params.id);
        res.status(200).json(dispositivos);
    } catch (error) {
        res.status(500).json({ message: "Error al obtener dispositivos", error });
    }
};

// Desvincular dispositivo
exports.desvincular = async (req, res) => {
    try {
        const eliminado = await authService.desvincular(req.params.id);
        if (!eliminado) return res.status(404).json({ message: "Dispositivo no encontrado" });
        res.status(200).json({ message: "Dispositivo desvinculado correctamente" });
    } catch (error) {
        res.status(500).json({ message: "Error al desvincular dispositivo", error });
    }
};
