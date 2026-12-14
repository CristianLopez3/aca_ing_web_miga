const router = require('express').Router();
const ctrl = require('../controllers/reservasController');
const { verificarToken, soloAdmin } = require('../middlewares/auth');

/**
 * @openapi
 * /api/reservas/disponibilidad:
 *   get:
 *     summary: Franjas de una hora con sus cupos libres para una fecha
 *     tags: [Reservas]
 *     parameters:
 *       - in: query
 *         name: fecha
 *         required: true
 *         schema: { type: string, example: "2027-06-15" }
 *     responses:
 *       200: { description: Arreglo de franjas con hora y cupos_libres (vacío si ese día está cerrado) }
 *       400: { description: Falta la fecha o el formato no es AAAA-MM-DD }
 */
router.get('/disponibilidad', ctrl.disponibilidad);

/**
 * @openapi
 * /api/reservas:
 *   post:
 *     summary: Crea una reserva para el cliente que inició sesión
 *     tags: [Reservas]
 *     security: [ { bearerAuth: [] } ]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [fecha, hora, num_personas]
 *             properties:
 *               fecha: { type: string, example: "2027-06-15" }
 *               hora: { type: string, example: "10:00" }
 *               num_personas: { type: integer, example: 2 }
 *               notas: { type: string, example: "" }
 *     responses:
 *       201: { description: Reserva creada }
 *       400: { description: Datos inválidos, fecha pasada, fuera de horario o sin cupo }
 *       401: { description: Sin sesión }
 *   get:
 *     summary: Lista las reservas (el cliente ve las suyas, el admin todas)
 *     tags: [Reservas]
 *     security: [ { bearerAuth: [] } ]
 *     responses:
 *       200: { description: Arreglo de reservas }
 *       401: { description: Sin sesión }
 */
router.post('/', verificarToken, ctrl.crear);
router.get('/', verificarToken, ctrl.listar);

/**
 * @openapi
 * /api/reservas/{id}/estado:
 *   patch:
 *     summary: El administrador confirma o rechaza (cancelada) una reserva
 *     tags: [Reservas]
 *     security: [ { bearerAuth: [] } ]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               estado: { type: string, enum: [confirmada, cancelada] }
 *     responses:
 *       200: { description: Reserva actualizada }
 *       400: { description: Estado inválido }
 *       401: { description: Sin sesión }
 *       403: { description: No es administrador }
 *       404: { description: La reserva no existe }
 */
router.patch('/:id/estado', verificarToken, soloAdmin, ctrl.cambiarEstado);

/**
 * @openapi
 * /api/reservas/{id}:
 *   delete:
 *     summary: Cancela una reserva (no la borra, la deja en estado cancelada)
 *     tags: [Reservas]
 *     security: [ { bearerAuth: [] } ]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Reserva cancelada }
 *       401: { description: Sin sesión }
 *       404: { description: La reserva no existe o no es del cliente }
 */
router.delete('/:id', verificarToken, ctrl.cancelar);

module.exports = router;
