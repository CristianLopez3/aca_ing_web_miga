const router = require('express').Router();
const ctrl = require('../controllers/authController');

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     summary: Registra un usuario nuevo (siempre con rol cliente)
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, correo, contrasena]
 *             properties:
 *               nombre: { type: string, example: Cliente Prueba }
 *               correo: { type: string, example: cliente1@test.com }
 *               contrasena: { type: string, example: Clave12345 }
 *     responses:
 *       201: { description: Usuario creado }
 *       400: { description: Datos inválidos o correo ya registrado }
 */
router.post('/register', ctrl.registrar);

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     summary: Inicia sesión y devuelve el token JWT
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [correo, contrasena]
 *             properties:
 *               correo: { type: string, example: cliente@panaderia.com }
 *               contrasena: { type: string, example: Cliente12345 }
 *     responses:
 *       200: { description: Devuelve token y usuario }
 *       400: { description: Faltan datos }
 *       401: { description: Correo o contraseña incorrectos }
 */
router.post('/login', ctrl.iniciarSesion);

module.exports = router;
