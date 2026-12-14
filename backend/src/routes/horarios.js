const router = require('express').Router();
const ctrl = require('../controllers/horariosController');
const { verificarToken, soloAdmin } = require('../utils/authBridge');

/**
 * @openapi
 * /api/horarios:
 *   get:
 *     summary: Lista los horarios de atención de los 7 días de la semana
 *     tags: [Horarios]
 *     responses:
 *       200:
 *         description: Arreglo de 7 horarios ordenados de domingo (0) a sábado (6)
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Horario'
 */
router.get('/', ctrl.listar);

/**
 * @openapi
 * /api/horarios/{id}:
 *   put:
 *     summary: Actualiza el horario de atención de un día
 *     tags: [Horarios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [hora_apertura, hora_cierre, cupo_por_franja]
 *             properties:
 *               hora_apertura:
 *                 type: string
 *                 example: '07:00'
 *               hora_cierre:
 *                 type: string
 *                 example: '19:00'
 *               cupo_por_franja:
 *                 type: integer
 *                 example: 20
 *               activo:
 *                 type: boolean
 *                 default: true
 *                 example: true
 *     responses:
 *       200:
 *         description: Horario actualizado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Horario'
 *       400:
 *         description: Datos inválidos (cierre <= apertura o cupo <= 0)
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               error: Solicitud inválida
 *               mensaje: La hora de cierre debe ser mayor que la hora de apertura
 *       401:
 *         $ref: '#/components/responses/Unauthorized'
 *       403:
 *         $ref: '#/components/responses/Forbidden'
 *       404:
 *         description: El horario no existe
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               error: No encontrado
 *               mensaje: El horario no existe
 */
router.put('/:id', verificarToken, soloAdmin, ctrl.actualizar);

module.exports = router;
