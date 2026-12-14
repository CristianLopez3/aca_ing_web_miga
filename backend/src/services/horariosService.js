const AppError = require('../utils/AppError');
const repo = require('../repositories/horariosRepository');

const HORA_REGEX = /^([01]\d|2[0-3]):([0-5]\d)(:[0-5]\d)?$/;
const MAX_PG_INT = 2147483647;

function aSegundos(hora) {
  const [h, m, s = 0] = String(hora).split(':').map(Number);
  return h * 3600 + m * 60 + s;
}

function validarHorario(d = {}) {
  const data = d && typeof d === 'object' && !Array.isArray(d) ? d : {};
  const errores = [];
  const aperturaOk = typeof data.hora_apertura === 'string' && HORA_REGEX.test(data.hora_apertura);
  const cierreOk = typeof data.hora_cierre === 'string' && HORA_REGEX.test(data.hora_cierre);

  if (!aperturaOk) {
    errores.push('hora_apertura debe tener formato HH:MM');
  }
  if (!cierreOk) {
    errores.push('hora_cierre debe tener formato HH:MM');
  }
  if (aperturaOk && cierreOk && aSegundos(data.hora_cierre) <= aSegundos(data.hora_apertura)) {
    errores.push('La hora de cierre debe ser mayor que la hora de apertura');
  }
  if (
    !Number.isInteger(data.cupo_por_franja) ||
    data.cupo_por_franja <= 0 ||
    data.cupo_por_franja > MAX_PG_INT
  ) {
    errores.push('cupo_por_franja debe ser un entero mayor a 0');
  }
  if (data.activo !== undefined && typeof data.activo !== 'boolean') {
    errores.push('activo debe ser booleano (true o false)');
  }
  return errores;
}

function parseId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0 || id > MAX_PG_INT) {
    throw new AppError(400, 'El id del horario debe ser un entero positivo');
  }
  return id;
}

async function listar() {
  return repo.listar();
}

async function actualizar(rawId, datos) {
  const id = parseId(rawId);
  const errores = validarHorario(datos);
  if (errores.length > 0) {
    throw new AppError(400, errores.join('. '));
  }
  const actualizado = await repo.actualizar(id, {
    hora_apertura: datos.hora_apertura,
    hora_cierre: datos.hora_cierre,
    cupo_por_franja: datos.cupo_por_franja,
    activo: datos.activo !== undefined ? datos.activo : true,
  });
  if (!actualizado) {
    throw new AppError(404, 'El horario no existe');
  }
  return actualizado;
}

module.exports = {
  validarHorario,
  listar,
  actualizar,
};
