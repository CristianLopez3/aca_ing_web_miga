const pool = require('../config/db');

exports.obtenerClient = () => pool.connect();

exports.listarTodos = async () => {
  const { rows } = await pool.query(
    `SELECT p.*, u.nombre AS usuario_nombre, u.correo AS usuario_correo
     FROM pedidos p
     JOIN usuarios u ON u.id = p.usuario_id
     ORDER BY p.fecha DESC, p.id DESC`,
  );
  return rows;
};

exports.listarPorUsuario = async (usuarioId) => {
  const { rows } = await pool.query(
    `SELECT p.*
     FROM pedidos p
     WHERE p.usuario_id = $1
     ORDER BY p.fecha DESC, p.id DESC`,
    [usuarioId],
  );
  return rows;
};

exports.buscarPorId = async (id) => {
  const { rows } = await pool.query(
    `SELECT p.*, u.nombre AS usuario_nombre, u.correo AS usuario_correo
     FROM pedidos p
     JOIN usuarios u ON u.id = p.usuario_id
     WHERE p.id = $1`,
    [id],
  );
  return rows[0] || null;
};

exports.listarDetallesPorPedido = async (pedidoId) => {
  const { rows } = await pool.query(
    `SELECT d.id, d.pedido_id, d.producto_id, p.nombre AS producto_nombre,
            d.cantidad, d.precio_unitario
     FROM detalle_pedido d
     JOIN productos p ON p.id = d.producto_id
     WHERE d.pedido_id = $1
     ORDER BY d.id ASC`,
    [pedidoId],
  );
  return rows;
};

exports.listarDetallesPorPedidos = async (pedidoIds) => {
  if (!pedidoIds.length) return [];
  const { rows } = await pool.query(
    `SELECT d.id, d.pedido_id, d.producto_id, p.nombre AS producto_nombre,
            d.cantidad, d.precio_unitario
     FROM detalle_pedido d
     JOIN productos p ON p.id = d.producto_id
     WHERE d.pedido_id = ANY($1::int[])
     ORDER BY d.id ASC`,
    [pedidoIds],
  );
  return rows;
};

exports.actualizarEstado = async (id, estado) => {
  const { rows } = await pool.query(
    'UPDATE pedidos SET estado = $1 WHERE id = $2 RETURNING *',
    [estado, id],
  );
  return rows[0] || null;
};
