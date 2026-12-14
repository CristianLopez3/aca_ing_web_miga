const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const AppError = require('./AppError');

/**
 * Conflict-free bridge to Leonardo's auth middlewares (Issue #26).
 * - If `src/middlewares/auth.js` exists, delegates directly to it.
 * - Otherwise, enforces the exact same JWT/RBAC contract (401/403)
 *   so protected routes work immediately without creating merge conflicts.
 */
function loadAuthModule() {
  const authPath = path.join(__dirname, '..', 'middlewares', 'auth.js');
  if (fs.existsSync(authPath)) {
    // eslint-disable-next-line global-require, import/no-dynamic-require
    return require(authPath);
  }
  return null;
}

function fallbackVerificarToken(req, res, next) {
  const [tipo, token] = (req.headers.authorization || '').split(' ');
  if (tipo !== 'Bearer' || !token) {
    throw new AppError(401, 'Debes iniciar sesión');
  }
  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    throw new AppError(401, 'La sesión no es válida o expiró');
  }
  next();
}

function fallbackSoloAdmin(req, res, next) {
  if (!req.usuario || req.usuario.rol !== 'admin') {
    throw new AppError(403, 'Esta acción es solo para administradores');
  }
  next();
}

function verificarToken(req, res, next) {
  const mod = loadAuthModule();
  if (mod && typeof mod.verificarToken === 'function') {
    return mod.verificarToken(req, res, next);
  }
  return fallbackVerificarToken(req, res, next);
}

function soloAdmin(req, res, next) {
  const mod = loadAuthModule();
  if (mod && typeof mod.soloAdmin === 'function') {
    return mod.soloAdmin(req, res, next);
  }
  return fallbackSoloAdmin(req, res, next);
}

module.exports = { verificarToken, soloAdmin };
