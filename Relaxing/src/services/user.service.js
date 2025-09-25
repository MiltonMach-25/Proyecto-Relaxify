const db = require('../config/db.config');

// Listar todos los usuarios registrados
exports.listarUsuarios = async () => {
    const [rows] = await db.execute('SELECT * FROM usuarios');
    return rows;
};

// Consultar perfil de usuario por id
exports.perfilUsuario = async (id) => {
    const [rows] = await db.execute('SELECT * FROM usuarios WHERE id = ?', [id]);
    return rows[0];
};

// Actualizar información de usuario
exports.actualizarUsuario = async (id, { nombre, correo }) => {
    const [result] = await db.execute(
        'UPDATE usuarios SET nombre = ?, correo = ? WHERE id = ?',
        [nombre, correo, id]
    );
    return result.affectedRows > 0;
};

// Eliminar usuario
exports.eliminarUsuario = async (id) => {
    const [result] = await db.execute('DELETE FROM usuarios WHERE id = ?', [id]);
    return result.affectedRows > 0;
};

// Ver preferencias de usuario
exports.verPreferencias = async (id) => {
    const [rows] = await db.execute('SELECT * FROM preferencias WHERE user_id = ?', [id]);
    return rows[0];
};

// Configurar notificaciones
exports.configurarNotificaciones = async (id, notificaciones) => {
    const [result] = await db.execute(
        'UPDATE preferencias SET notificaciones = ? WHERE user_id = ?',
        [notificaciones, id]
    );
    return result.affectedRows > 0;
};

// Ver conexiones con amigos
exports.verConexiones = async (id) => {
    const [rows] = await db.execute('SELECT * FROM conexiones WHERE user_id = ?', [id]);
    return rows;
};

// Actualizar estado visible
exports.cambiarEstado = async (id, estado) => {
    const [result] = await db.execute(
        'UPDATE usuarios SET estado_visible = ? WHERE id = ?',
        [estado, id]
    );
    return result.affectedRows > 0;
};
