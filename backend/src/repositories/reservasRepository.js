// Único lugar donde se escribe SQL de reservas (y la consulta del horario del día).
const pool = require('../config/db');

exports.horarioDelDia = async (diaSemana) =>
  (await pool.query(
    'SELECT * FROM horarios WHERE dia_semana = $1 AND activo = true',
    [diaSemana]
  )).rows[0];

// Personas ya reservadas en una fecha y hora (no cuentan las canceladas)
exports.ocupados = async (fecha, hora) =>
  Number((await pool.query(
    `SELECT COALESCE(SUM(num_personas), 0) AS ocupados
     FROM reservas
     WHERE fecha = $1 AND hora = $2 AND estado <> 'cancelada'`,
    [fecha, hora]
  )).rows[0].ocupados);

exports.crear = async ({ usuarioId, fecha, hora, numPersonas, notas }) =>
  (await pool.query(
    `INSERT INTO reservas (usuario_id, fecha, hora, num_personas, notas)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, usuario_id, to_char(fecha, 'YYYY-MM-DD') AS fecha,
               to_char(hora, 'HH24:MI') AS hora, num_personas, estado, notas`,
    [usuarioId, fecha, hora, numPersonas, notas]
  )).rows[0];

const CAMPOS = `r.id, r.usuario_id, to_char(r.fecha, 'YYYY-MM-DD') AS fecha,
                to_char(r.hora, 'HH24:MI') AS hora, r.num_personas, r.estado, r.notas`;

exports.listarTodas = async () =>
  (await pool.query(
    `SELECT ${CAMPOS}, u.nombre AS usuario_nombre
     FROM reservas r JOIN usuarios u ON u.id = r.usuario_id
     ORDER BY r.fecha, r.hora`
  )).rows;

exports.listarDeUsuario = async (usuarioId) =>
  (await pool.query(
    `SELECT ${CAMPOS} FROM reservas r WHERE r.usuario_id = $1 ORDER BY r.fecha, r.hora`,
    [usuarioId]
  )).rows;

exports.buscarPorId = async (id) =>
  (await pool.query('SELECT * FROM reservas WHERE id = $1', [id])).rows[0];

exports.cambiarEstado = async (id, estado) =>
  (await pool.query(
    `UPDATE reservas r SET estado = $2 WHERE r.id = $1 RETURNING ${CAMPOS}`,
    [id, estado]
  )).rows[0];
