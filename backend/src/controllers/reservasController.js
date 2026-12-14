const AppError = require('../utils/AppError');
const servicio = require('../services/reservasService');
const repo = require('../repositories/reservasRepository');

const idValido = (id) => /^\d+$/.test(String(id));

// GET /api/reservas/disponibilidad?fecha=AAAA-MM-DD  (público)
exports.disponibilidad = async (req, res, next) => {
  try {
    res.json(await servicio.disponibilidad(req.query.fecha));
  } catch (err) { next(err); }
};

// POST /api/reservas  (cliente con sesión)
exports.crear = async (req, res, next) => {
  try {
    res.status(201).json(await servicio.crear(req.usuario.id, req.body));
  } catch (err) { next(err); }
};

// GET /api/reservas  (el cliente ve las suyas; el admin ve todas)
exports.listar = async (req, res, next) => {
  try {
    const lista = req.usuario.rol === 'admin'
      ? await repo.listarTodas()
      : await repo.listarDeUsuario(req.usuario.id);
    res.json(lista);
  } catch (err) { next(err); }
};

// PATCH /api/reservas/:id/estado  (solo admin). Rechazar = cancelada
exports.cambiarEstado = async (req, res, next) => {
  try {
    const { estado } = req.body || {};
    if (!['confirmada', 'cancelada'].includes(estado)) {
      throw new AppError(400, 'El estado debe ser confirmada o cancelada');
    }
    if (!idValido(req.params.id) || !(await repo.buscarPorId(req.params.id))) {
      throw new AppError(404, 'La reserva no existe');
    }
    res.json(await repo.cambiarEstado(req.params.id, estado));
  } catch (err) { next(err); }
};

// DELETE /api/reservas/:id  (cancelar). No borra la fila: la deja en estado cancelada
exports.cancelar = async (req, res, next) => {
  try {
    const reserva = idValido(req.params.id) ? await repo.buscarPorId(req.params.id) : null;
    const esDuenio = reserva && reserva.usuario_id === req.usuario.id;
    if (!reserva || (req.usuario.rol !== 'admin' && !esDuenio)) {
      throw new AppError(404, 'La reserva no existe');
    }
    const actualizada = await repo.cambiarEstado(req.params.id, 'cancelada');
    res.json({ mensaje: 'Reserva cancelada', reserva: actualizada });
  } catch (err) { next(err); }
};
