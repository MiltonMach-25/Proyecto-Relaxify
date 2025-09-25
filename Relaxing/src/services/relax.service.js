const db = require('../config/db.config');

// Ver ejercicios de relajación
exports.verEjercicios = async () => {
    const [rows] = await db.execute('SELECT * FROM ejercicios_relajacion');
    return rows;
};

// Crear un nuevo ejercicio
exports.nuevoEjercicio = async (nuevoEjercicio) => {
    const [result] = await db.execute(
        'INSERT INTO ejercicios_relajacion (titulo, descripcion, duracion) VALUES (?, ?, ?)',
        [nuevoEjercicio.titulo, nuevoEjercicio.descripcion, nuevoEjercicio.duracion]
    );
    return { id: result.insertId, ...nuevoEjercicio };
};

// Editar ejercicio existente
exports.editarEjercicio = async (id, editarEjercicio) => {
    const [result] = await db.execute(
        'UPDATE ejercicios_relajacion SET titulo = ?, descripcion = ?, duracion = ? WHERE id = ?',
        [editarEjercicio.titulo, editarEjercicio.descripcion, editarEjercicio.duracion, id]
    );
    return result.affectedRows > 0;
};

// Eliminar ejercicio
exports.eliminarEjercicio = async (id) => {
    const [result] = await db.execute('DELETE FROM ejercicios_relajacion WHERE id = ?', [id]);
    return result.affectedRows > 0;
};

// Escuchar música relajante
exports.verMusica = async () => {
    const [rows] = await db.execute('SELECT * FROM musica_relajante');
    return rows;
};

// Ver meditaciones guiadas
exports.verMeditaciones = async () => {
    const [rows] = await db.execute('SELECT * FROM meditaciones');
    return rows;
};

// Acceder a ejercicios de respiración
exports.verRespiracion = async () => {
    const [rows] = await db.execute('SELECT * FROM ejercicios_respiracion');
    return rows;
};

// Participar en reto de 30 días
exports.verReto30Dias = async () => {
    const [rows] = await db.execute('SELECT * FROM reto_30_dias');
    return rows;
};

// Consultar historial de sesiones
exports.verSesiones = async (id) => {
    const [rows] = await db.execute('SELECT * FROM sesiones WHERE user_id = ?', [id]);
    return rows;
};

// Generar sesión personalizada
exports.crearSesion = async (nuevaSesion) => {
    const [result] = await db.execute(
        'INSERT INTO sesiones (user_id, tipo, duracion, fecha) VALUES (?, ?, ?, NOW())',
        [nuevaSesion.userId, nuevaSesion.tipo, nuevaSesion.duracion]
    );
    return { id: result.insertId, ...nuevaSesion };
};
