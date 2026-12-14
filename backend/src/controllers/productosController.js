const service = require('../services/productosService');

exports.listar = async (req, res) => {
  const productos = await service.listar();
  res.status(200).json(productos);
};

exports.obtener = async (req, res) => {
  const producto = await service.obtenerPorId(req.params.id);
  res.status(200).json(producto);
};

exports.crear = async (req, res) => {
  const creado = await service.crear(req.body);
  res.status(201).json(creado);
};

exports.actualizar = async (req, res) => {
  const actualizado = await service.actualizar(req.params.id, req.body);
  res.status(200).json(actualizado);
};

exports.eliminar = async (req, res) => {
  const resultado = await service.eliminar(req.params.id);
  res.status(200).json(resultado);
};
