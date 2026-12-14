const pool = require('../config/db');

exports.obtenerClient = () => pool.connect();

exports.buscarProductoParaActualizar = async (client, productoId) => {
  const { rows } = await client.query(
    'SELECT id, nombre, precio, stock, disponible FROM productos WHERE id = $1 FOR UPDATE',
    [productoId],
  );
  return rows[0] || null;
};

exports.descontarStock = async (client, productoId, cantidad) => {
  await client.query(
    'UPDATE productos SET stock = stock - $1 WHERE id = $2',
    [cantidad, productoId],
  );
};

exports.sumarStock = async (client, productoId, cantidad) => {
  await client.query(
    'UPDATE productos SET stock = stock + $1 WHERE id = $2',
    [cantidad, productoId],
  );
};

exports.crearPedido = async (client, usuarioId, total) => {
  const { rows } = await client.query(
    'INSERT INTO pedidos (usuario_id, total) VALUES ($1, $2) RETURNING *',
    [usuarioId, total],
  );
  return rows[0];
};

exports.crearDetallePedido = async (client, pedidoId, productoId, cantidad, precioUnitario) => {
  await client.query(
    `INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, precio_unitario)
     VALUES ($1, $2, $3, $4)`,
    [pedidoId, productoId, cantidad, precioUnitario],
  );
};

exports.buscarPedidoParaActualizar = async (client, id) => {
  const { rows } = await client.query(
    'SELECT * FROM pedidos WHERE id = $1 FOR UPDATE',
    [id],
  );
  return rows[0] || null;
};

exports.listarItemsPedido = async (client, pedidoId) => {
  const { rows } = await client.query(
    'SELECT producto_id, cantidad FROM detalle_pedido WHERE pedido_id = $1 ORDER BY producto_id ASC',
    [pedidoId],
  );
  return rows;
};

exports.actualizarEstadoConClient = async (client, id, estado) => {
  const { rows } = await client.query(
    'UPDATE pedidos SET estado = $1 WHERE id = $2 RETURNING *',
    [estado, id],
  );
  return rows[0] || null;
};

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
