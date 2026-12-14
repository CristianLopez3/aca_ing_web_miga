const service = require('../services/menuService');

exports.obtener = async (req, res) => {
  const { categoria, q } = req.query;
  const menu = await service.obtenerMenu({ categoria, q });
  res.status(200).json(menu);
};
