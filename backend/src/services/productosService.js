const AppError = require('../utils/AppError');
const repo = require('../repositories/productosRepository');

function validarProducto(d = {}) {
  const errores = [];
  if (!d.nombre || !String(d.nombre).trim()) {
    errores.push('El nombre es obligatorio');
  }
  if (typeof d.precio !== 'number' || Number.isNaN(d.precio) || d.precio <= 0) {
    errores.push('El precio debe ser mayor a 0');
  }
  if (!Number.isInteger(d.stock) || d.stock < 0) {
    errores.push('El stock debe ser un entero mayor o igual a 0');
  }
  if (!d.categoria || !String(d.categoria).trim()) {
    errores.push('La categoría es obligatoria');
  }
  return errores;
}

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError(400, 'El id del producto debe ser un entero positivo');
  }
  return id;
}

async function listar() {
  return repo.listar();
}

async function obtenerPorId(rawId) {
  const id = parseId(rawId);
  const producto = await repo.buscarPorId(id);
  if (!producto) {
    throw new AppError(404, 'El producto no existe');
  }
  return producto;
}

async function crear(datos) {
  const errores = validarProducto(datos);
  if (errores.length > 0) {
    throw new AppError(400, errores.join('. '));
  }
  return repo.crear({
    nombre: String(datos.nombre).trim(),
    descripcion: datos.descripcion != null ? String(datos.descripcion) : '',
    precio: datos.precio,
    stock: datos.stock,
    categoria: String(datos.categoria).trim(),
    imagen_url: datos.imagen_url != null ? String(datos.imagen_url) : '',
    disponible: datos.disponible !== undefined ? Boolean(datos.disponible) : true,
  });
}

async function actualizar(rawId, datos) {
  const id = parseId(rawId);
  const errores = validarProducto(datos);
  if (errores.length > 0) {
    throw new AppError(400, errores.join('. '));
  }
  const actualizado = await repo.actualizar(id, {
    nombre: String(datos.nombre).trim(),
    descripcion: datos.descripcion != null ? String(datos.descripcion) : '',
    precio: datos.precio,
    stock: datos.stock,
    categoria: String(datos.categoria).trim(),
    imagen_url: datos.imagen_url != null ? String(datos.imagen_url) : '',
    disponible: datos.disponible !== undefined ? Boolean(datos.disponible) : true,
  });
  if (!actualizado) {
    throw new AppError(404, 'El producto no existe');
  }
  return actualizado;
}

async function eliminar(rawId) {
  const id = parseId(rawId);
  try {
    const eliminado = await repo.eliminar(id);
    if (!eliminado) {
      throw new AppError(404, 'El producto no existe');
    }
    return { mensaje: 'Producto eliminado correctamente' };
  } catch (err) {
    if (err && err.code === '23503') {
      throw new AppError(
        400,
        'No se puede eliminar un producto con pedidos; márcalo como no disponible',
      );
    }
    throw err;
  }
}

module.exports = {
  validarProducto,
  listar,
  obtenerPorId,
  crear,
  actualizar,
  eliminar,
};
