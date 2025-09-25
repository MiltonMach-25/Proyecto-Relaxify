const db = require('../config/db.config');

exports.crearAlerta = async ({ usuarioId, tipo, descripcion, nivel }) => {
    const [result] = await db.execute(
        'INSERT INTO alertas (usuario_id, tipo, descripcion, nivel, fecha, resuelta) VALUES (?, ?, ?, ?, NOW(), 0)',
        [usuarioId, tipo, descripcion, nivel]
    );
    return { id: result.insertId, usuarioId, tipo, descripcion, nivel };
};

exports.resolverAlerta = async (id) => {
    const [result] = await db.execute(
        'UPDATE alertas SET resuelta = 1 WHERE id = ?',
        [id]
    );
    return { id, resuelta: result.affectedRows > 0 };
};

exports.eliminarAlerta = async (id) => {
    const [result] = await db.execute(
        'DELETE FROM alertas WHERE id = ?',
        [id]
    );
    return { id, eliminado: result.affectedRows > 0 };
};

exports.verHistorial = async (usuarioId) => {
    const [rows] = await db.execute(
        'SELECT * FROM alertas WHERE usuario_id = ? ORDER BY fecha DESC',
        [usuarioId]
    );
    return rows;
};
