const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const AppError = require('../utils/AppError');
const usuarios = require('../repositories/usuariosRepository');

const CORREO_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/auth/register  ->  201 con el usuario creado, 400 si los datos son inválidos
exports.registrar = async (req, res, next) => {
  try {
    const { nombre, contrasena } = req.body || {};
    const correo = String((req.body || {}).correo || '').trim().toLowerCase();

    const errores = [];
    if (!nombre || !String(nombre).trim()) errores.push('El nombre es obligatorio');
    if (!CORREO_VALIDO.test(correo)) errores.push('El correo no tiene un formato válido');
    if (typeof contrasena !== 'string' || contrasena.length < 8) {
      errores.push('La contraseña debe tener mínimo 8 caracteres');
    }
    if (errores.length) throw new AppError(400, errores.join('. '));

    if (await usuarios.buscarPorCorreo(correo)) {
      throw new AppError(400, 'El correo ya está registrado');
    }

    const hash = await bcrypt.hash(contrasena, 10);
    // El rol SIEMPRE queda como cliente: nunca se lee el rol que venga en la petición.
    const usuario = await usuarios.crear({ nombre: String(nombre).trim(), correo, hash });
    res.status(201).json(usuario);
  } catch (err) {
    next(err);
  }
};

// POST /api/auth/login  ->  200 con { token, usuario }, 400 si faltan datos, 401 si no coinciden
exports.iniciarSesion = async (req, res, next) => {
  try {
    const { contrasena } = req.body || {};
    const correo = String((req.body || {}).correo || '').trim().toLowerCase();
    if (!correo || !contrasena) throw new AppError(400, 'El correo y la contraseña son obligatorios');

    const usuario = await usuarios.buscarPorCorreo(correo);
    const coincide = usuario ? await bcrypt.compare(String(contrasena), usuario.contrasena) : false;
    // Mismo mensaje si el correo no existe o si la clave es incorrecta, para no revelar qué correos existen.
    if (!coincide) throw new AppError(401, 'Correo o contraseña incorrectos');

    const token = jwt.sign(
      { id: usuario.id, nombre: usuario.nombre, rol: usuario.rol },
      process.env.JWT_SECRET, // se lee en el momento de la petición
      { expiresIn: '2h' }
    );
    res.json({
      token,
      usuario: { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol },
    });
  } catch (err) {
    next(err);
  }
};
