// Único lugar donde se escribe SQL de la tabla usuarios.
// Se usa siempre pool.query para que las pruebas puedan simular la base de datos.
const pool = require('../config/db');

exports.buscarPorCorreo = async (correo) =>
  (await pool.query('SELECT * FROM usuarios WHERE correo = $1', [correo])).rows[0];

exports.crear = async ({ nombre, correo, hash }) =>
  (await pool.query(
    `INSERT INTO usuarios (nombre, correo, contrasena, rol)
     VALUES ($1, $2, $3, 'cliente')
     RETURNING id, nombre, correo, rol`,
    [nombre, correo, hash]
  )).rows[0];
