const productosRepo = require('../repositories/productosRepository');

function agruparMenu(productos) {
  return productos.reduce((acc, producto) => {
    if (!producto.disponible) return acc;
    const cat = producto.categoria || 'Otros';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(producto);
    return acc;
  }, {});
}

async function obtenerMenu({ categoria, q } = {}) {
  const filas = await productosRepo.listarDisponibles({ categoria, q });
  return agruparMenu(filas);
}

module.exports = {
  agruparMenu,
  obtenerMenu,
};
