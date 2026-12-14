const pool = require('../config/db');

exports.listar = async () => {
  const { rows } = await pool.query('SELECT * FROM productos ORDER BY id ASC');
  return rows;
};

exports.listarDisponibles = async ({ categoria, q } = {}) => {
  const condiciones = ['disponible = TRUE'];
  const params = [];

  if (categoria) {
    params.push(categoria);
    condiciones.push(`LOWER(categoria) = LOWER($${params.length})`);
  }

  if (q) {
    const qEscapado = String(q).replace(/[\\%_]/g, '\\$&');
    params.push(`%${qEscapado}%`);
    condiciones.push(
      `(LOWER(nombre) LIKE LOWER($${params.length}) ESCAPE '\\' OR LOWER(COALESCE(descripcion, '')) LIKE LOWER($${params.length}) ESCAPE '\\')`,
    );
  }

  const sql = `SELECT * FROM productos WHERE ${condiciones.join(' AND ')} ORDER BY id ASC`;
  const { rows } = await pool.query(sql, params);
  return rows;
};

exports.buscarPorId = async (id) => {
  const { rows } = await pool.query('SELECT * FROM productos WHERE id = $1', [id]);
  return rows[0] || null;
};

exports.crear = async ({
  nombre,
  descripcion = '',
  precio,
  stock,
  categoria,
  imagen_url = '',
  disponible = true,
}) => {
  const { rows } = await pool.query(
    `INSERT INTO productos (nombre, descripcion, precio, stock, categoria, imagen_url, disponible)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [nombre, descripcion, precio, stock, categoria, imagen_url, disponible],
  );
  return rows[0];
};

exports.actualizar = async (
  id,
  { nombre, descripcion = '', precio, stock, categoria, imagen_url = '', disponible = true },
) => {
  const { rows } = await pool.query(
    `UPDATE productos
     SET nombre = $1,
         descripcion = $2,
         precio = $3,
         stock = $4,
         categoria = $5,
         imagen_url = $6,
         disponible = $7
     WHERE id = $8
     RETURNING *`,
    [nombre, descripcion, precio, stock, categoria, imagen_url, disponible, id],
  );
  return rows[0] || null;
};

exports.eliminar = async (id) => {
  const { rows } = await pool.query(
    'DELETE FROM productos WHERE id = $1 RETURNING id',
    [id],
  );
  return rows[0] || null;
};
