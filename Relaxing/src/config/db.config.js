const mysql = require('mysql2/promise');
require('dotenv').config();

const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Test de conexión 
(async () => {
  try {
    const [rows] = await db.query('SELECT NOW() AS fecha');
    console.log(`Conectado a RelaxifyDB - Hora actual: ${rows[0].fecha}`);
  } catch (err) {
    console.error('Error de conexión a la base de datos:', err.message);
  }
})();

module.exports = db;
