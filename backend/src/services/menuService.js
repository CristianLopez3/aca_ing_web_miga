const productosRepo = require('../repositories/productosRepository');

function sanitizarParametro(valor) {
  if (typeof valor !== 'string') return undefined;
  const limpio = valor.trim();
  return limpio.length > 0 ? limpio : undefined;
}

function agruparMenu(productos) {
  if (!Array.isArray(productos)) return {};

  return productos.reduce((acc, producto) => {
    if (!producto || !producto.disponible) return acc;
    const cat = typeof producto.categoria === 'string' && producto.categoria.trim()
      ? producto.categoria
      : 'Otros';
    if (!Object.prototype.hasOwnProperty.call(acc, cat)) {
      acc[cat] = [];
    }
    acc[cat].push(producto);
    return acc;
  }, {});
}

async function obtenerMenu({ categoria, q } = {}) {
  const filas = await productosRepo.listarDisponibles({
    categoria: sanitizarParametro(categoria),
    q: sanitizarParametro(q),
  });
  return agruparMenu(filas);
}

module.exports = {
  agruparMenu,
  obtenerMenu,
};
