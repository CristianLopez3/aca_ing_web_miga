const service = require('../services/horariosService');

exports.listar = async (req, res) => {
  const horarios = await service.listar();
  res.status(200).json(horarios);
};

exports.actualizar = async (req, res) => {
  const actualizado = await service.actualizar(req.params.id, req.body);
  res.status(200).json(actualizado);
};
