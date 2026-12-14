const AppError = require('../utils/AppError');
const repo = require('../repositories/pedidosRepository');

const ESTADOS_PEDIDO = ['pendiente', 'preparando', 'entregado', 'cancelado'];

function calcularTotal(items) {
  return items.reduce((suma, i) => suma + Number(i.precio) * i.cantidad, 0);
}

function validarStock(producto, cantidad) {
  if (cantidad > producto.stock) {
    throw new AppError(
      400,
      `Stock insuficiente de ${producto.nombre}: quedan ${producto.stock}`,
    );
  }
}

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(400, 'El id del pedido debe ser un entero positivo');
  }
  return id;
}

function validarItemsPedido(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new AppError(400, 'El pedido debe incluir al menos un producto en items');
  }
  for (const item of items) {
    if (!item || !Number.isInteger(item.producto_id) || item.producto_id <= 0) {
      throw new AppError(400, 'Cada item debe tener un producto_id entero positivo');
    }
    if (!Number.isInteger(item.cantidad) || item.cantidad <= 0) {
      throw new AppError(400, 'La cantidad de cada item debe ser un entero mayor a 0');
    }
  }
}

async function crearPedido(usuarioId, items) {
  validarItemsPedido(items);

  const client = await repo.obtenerClient();
  try {
    await client.query('BEGIN');

    const detalles = [];
    for (const item of items) {
      const { rows } = await client.query(
        'SELECT id, nombre, precio, stock, disponible FROM productos WHERE id = $1 FOR UPDATE',
        [item.producto_id],
      );
      const producto = rows[0];
      if (!producto || !producto.disponible) {
        throw new AppError(404, `Producto ${item.producto_id} no disponible`);
      }

      validarStock(producto, item.cantidad);

      detalles.push({
        producto_id: producto.id,
        nombre: producto.nombre,
        cantidad: item.cantidad,
        precio: Number(producto.precio),
      });

      await client.query(
        'UPDATE productos SET stock = stock - $1 WHERE id = $2',
        [item.cantidad, producto.id],
      );
    }

    const total = calcularTotal(detalles);
    const pedido = (
      await client.query(
        'INSERT INTO pedidos (usuario_id, total) VALUES ($1, $2) RETURNING *',
        [usuarioId, total],
      )
    ).rows[0];

    for (const d of detalles) {
      await client.query(
        `INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, precio_unitario)
         VALUES ($1, $2, $3, $4)`,
        [pedido.id, d.producto_id, d.cantidad, d.precio],
      );
    }

    await client.query('COMMIT');
    return {
      ...pedido,
      total: Number(pedido.total),
      detalles: detalles.map((d) => ({
        producto_id: d.producto_id,
        producto_nombre: d.nombre,
        cantidad: d.cantidad,
        precio_unitario: d.precio,
      })),
    };
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

async function listarPedidos(usuario) {
  const pedidos =
    usuario.rol === 'admin'
      ? await repo.listarTodos()
      : await repo.listarPorUsuario(usuario.id);

  if (pedidos.length === 0) return [];

  const detalles = await repo.listarDetallesPorPedidos(pedidos.map((p) => p.id));
  const detallesPorPedido = detalles.reduce((acc, d) => {
    if (!acc[d.pedido_id]) acc[d.pedido_id] = [];
    acc[d.pedido_id].push(d);
    return acc;
  }, {});

  return pedidos.map((p) => ({
    ...p,
    detalles: detallesPorPedido[p.id] || [],
  }));
}

async function obtenerPedidoPorId(rawId, usuario) {
  const id = parseId(rawId);
  const pedido = await repo.buscarPorId(id);
  if (!pedido) {
    throw new AppError(404, 'El pedido no existe');
  }
  if (usuario.rol !== 'admin' && pedido.usuario_id !== usuario.id) {
    throw new AppError(403, 'No tienes permiso para ver este pedido');
  }
  const detalles = await repo.listarDetallesPorPedido(id);
  return { ...pedido, detalles };
}

async function actualizarEstado(rawId, estado) {
  const id = parseId(rawId);
  if (!ESTADOS_PEDIDO.includes(estado)) {
    throw new AppError(
      400,
      `Estado inválido. Valores permitidos: ${ESTADOS_PEDIDO.join(', ')}`,
    );
  }
  const actualizado = await repo.actualizarEstado(id, estado);
  if (!actualizado) {
    throw new AppError(404, 'El pedido no existe');
  }
  return actualizado;
}

async function cancelarPedido(rawId, usuario) {
  const id = parseId(rawId);

  const client = await repo.obtenerClient();
  try {
    await client.query('BEGIN');

    const { rows } = await client.query(
      'SELECT * FROM pedidos WHERE id = $1 FOR UPDATE',
      [id],
    );
    const pedido = rows[0];
    if (!pedido) {
      throw new AppError(404, 'El pedido no existe');
    }
    if (usuario.rol !== 'admin' && pedido.usuario_id !== usuario.id) {
      throw new AppError(403, 'No tienes permiso para cancelar este pedido');
    }
    if (pedido.estado === 'cancelado') {
      throw new AppError(400, 'El pedido ya se encuentra cancelado');
    }
    if (usuario.rol !== 'admin' && pedido.estado !== 'pendiente') {
      throw new AppError(
        400,
        'Solo puedes cancelar pedidos que estén en estado pendiente',
      );
    }

    const { rows: detalles } = await client.query(
      'SELECT producto_id, cantidad FROM detalle_pedido WHERE pedido_id = $1',
      [id],
    );

    for (const d of detalles) {
      await client.query(
        'UPDATE productos SET stock = stock + $1 WHERE id = $2',
        [d.cantidad, d.producto_id],
      );
    }

    const cancelado = (
      await client.query(
        "UPDATE pedidos SET estado = 'cancelado' WHERE id = $1 RETURNING *",
        [id],
      )
    ).rows[0];

    await client.query('COMMIT');
    return {
      mensaje: 'Pedido cancelado correctamente',
      pedido: cancelado,
    };
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}

module.exports = {
  ESTADOS_PEDIDO,
  calcularTotal,
  validarStock,
  crearPedido,
  listarPedidos,
  obtenerPedidoPorId,
  actualizarEstado,
  cancelarPedido,
};
