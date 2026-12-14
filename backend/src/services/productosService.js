const AppError = require('../utils/AppError');
const repo = require('../repositories/productosRepository');

function validarProducto(d) {
  const data = d && typeof d === 'object' ? d : {};
  const errores = [];

  if (typeof data.nombre !== 'string' || !data.nombre.trim()) {
    errores.push('El nombre es obligatorio');
  } else if (data.nombre.trim().length > 120) {
    errores.push('El nombre no puede superar 120 caracteres');
  }

  if (typeof data.precio !== 'number' || !Number.isFinite(data.precio) || data.precio <= 0) {
    errores.push('El precio debe ser mayor a 0');
  } else if (data.precio > 99999999.99) {
    errores.push('El precio excede el límite permitido');
  }

  if (!Number.isInteger(data.stock) || data.stock < 0) {
    errores.push('El stock debe ser un entero mayor o igual a 0');
  }

  if (typeof data.categoria !== 'string' || !data.categoria.trim()) {
    errores.push('La categoría es obligatoria');
  } else if (data.categoria.trim().length > 60) {
    errores.push('La categoría no puede superar 60 caracteres');
  }

  if (data.disponible !== undefined && typeof data.disponible !== 'boolean') {
    errores.push('El campo disponible debe ser booleano (true o false)');
  }

  if (data.descripcion !== undefined && data.descripcion !== null && typeof data.descripcion !== 'string') {
    errores.push('La descripción debe ser texto');
  }

  if (data.imagen_url !== undefined && data.imagen_url !== null && typeof data.imagen_url !== 'string') {
    errores.push('La URL de imagen debe ser texto');
  }

  return errores;
}

function normalizarPayloadProducto(datos) {
  return {
    nombre: datos.nombre.trim(),
    descripcion: datos.descripcion != null ? datos.descripcion : '',
    precio: datos.precio,
    stock: datos.stock,
    categoria: datos.categoria.trim(),
    imagen_url: datos.imagen_url != null ? datos.imagen_url : '',
    disponible: datos.disponible !== undefined ? datos.disponible : true,
  };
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
  return repo.crear(normalizarPayloadProducto(datos));
}

async function actualizar(rawId, datos) {
  const id = parseId(rawId);
  const errores = validarProducto(datos);
  if (errores.length > 0) {
    throw new AppError(400, errores.join('. '));
  }
  const actualizado = await repo.actualizar(id, normalizarPayloadProducto(datos));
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
    return { mensaje: 'Producto eliminado' };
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
