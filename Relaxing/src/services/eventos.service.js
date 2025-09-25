const db = require('../config/db.config');

// Listar eventos
exports.listarEventos = async () => {
    const [rows] = await db.execute('SELECT * FROM eventos');
    return rows;
};

// Crear evento
exports.crearEvento = async (nuevoEvento) => {
    const [result] = await db.execute(
        'INSERT INTO eventos (nombre, descripcion, fecha, lugar) VALUES (?, ?, ?, ?)',
        [nuevoEvento.nombre, nuevoEvento.descripcion, nuevoEvento.fecha, nuevoEvento.lugar]
    );
    return { id: result.insertId, ...nuevoEvento };
};

// Editar evento
exports.editarEvento = async (id, data) => {
    const [result] = await db.execute(
        'UPDATE eventos SET nombre = ?, descripcion = ?, fecha = ?, lugar = ? WHERE id = ?',
        [data.nombre, data.descripcion, data.fecha, data.lugar, id]
    );
    return result.affectedRows > 0;
};

// Eliminar evento
exports.eliminarEvento = async (id) => {
    const [result] = await db.execute('DELETE FROM eventos WHERE id = ?', [id]);
    return result.affectedRows > 0;
};

// Inscribirse a un evento
exports.inscribirse = async (eventoId, userId) => {
    const [result] = await db.execute(
        'INSERT INTO inscripciones (evento_id, usuario_id) VALUES (?, ?)',
        [eventoId, userId]
    );
    return { id: result.insertId, eventoId, userId };
};

// Cancelar inscripción
exports.cancelarInscripcion = async (eventoId, userId) => {
    const [result] = await db.execute(
        'DELETE FROM inscripciones WHERE evento_id = ? AND usuario_id = ?',
        [eventoId, userId]
    );
    return result.affectedRows > 0;
};

// Ver calendario
exports.getCalendario = async () => {
    const [rows] = await db.execute(
        'SELECT id, nombre, fecha FROM eventos ORDER BY fecha ASC'
    );
    return rows;
};
