const pool = require('../config/db');

exports.listar = async () => {
  const { rows } = await pool.query(
    'SELECT * FROM horarios ORDER BY dia_semana ASC',
  );
  return rows;
};

exports.actualizar = async (
  id,
  { hora_apertura, hora_cierre, cupo_por_franja, activo },
) => {
  const { rows } = await pool.query(
    `UPDATE horarios
     SET hora_apertura = $1,
         hora_cierre = $2,
         cupo_por_franja = $3,
         activo = $4
     WHERE id = $5
     RETURNING *`,
    [hora_apertura, hora_cierre, cupo_por_franja, activo, id],
  );
  return rows[0] || null;
};
