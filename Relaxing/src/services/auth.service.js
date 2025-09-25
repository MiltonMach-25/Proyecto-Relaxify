const db = require('../config/db.config');

// Registrar un nuevo usuario (sin contraseña)
exports.registrar = async ({ nombre, correo }) => {
    const [result] = await db.execute(
        'INSERT INTO usuarios (nombre, correo) VALUES (?, ?)',
        [nombre, correo]
    );
    return { id: result.insertId, nombre, correo };
};

// Iniciar sesión (solo con correo)
exports.login = async ({ correo }) => {
    const [rows] = await db.execute(
        'SELECT id_usuario, nombre, correo FROM usuarios WHERE correo = ?',
        [correo]
    );
    return rows[0] || null;
};

// Cerrar sesión
exports.logout = async (id_usuario) => {
    const [result] = await db.execute(
        'UPDATE usuarios SET session_activa = 0 WHERE id_usuario = ?',
        [id_usuario]
    );
    return result.affectedRows > 0;
};

// Recuperar usuario por correo
exports.recuperar = async (correo) => {
    const [rows] = await db.execute(
        'SELECT id_usuario, nombre, correo FROM usuarios WHERE correo = ?',
        [correo]
    );
    return rows[0] || null;
};

// Verificar cuenta
exports.verificar = async (id_usuario) => {
    const [rows] = await db.execute(
        'SELECT verificado FROM usuarios WHERE id_usuario = ?',
        [id_usuario]
    );
    return rows[0] || null;
};

// Generar o consultar token
exports.token = async (id_usuario) => {
    const [rows] = await db.execute(
        'SELECT token FROM usuarios WHERE id_usuario = ?',
        [id_usuario]
    );
    return rows[0] || null;
};

// Listar dispositivos de un usuario
exports.dispositivos = async (id_usuario) => {
    const [rows] = await db.execute(
        'SELECT * FROM dispositivos WHERE id_usuario = ?',
        [id_usuario]
    );
    return rows;
};

// Desvincular dispositivo
exports.desvincular = async (id_dispositivo) => {
    const [result] = await db.execute(
        'DELETE FROM dispositivos WHERE id_dispositivo = ?',
        [id_dispositivo]
    );
    return result.affectedRows > 0;
};
