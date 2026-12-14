const router = require('express').Router();
const ctrl = require('../controllers/pedidosController');
const { verificarToken, soloAdmin } = require('../utils/authBridge');

/**
 * @openapi
 * /api/pedidos:
 *   post:
 *     summary: Crea un nuevo pedido con validación de stock en transacción
 *     tags: [Pedidos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [items]
 *             properties:
 *               items:
 *                 type: array
 *                 items:
 *                   $ref: '#/components/schemas/PedidoItemInput'
 *     responses:
 *       201:
 *         description: Pedido creado (total calculado en el servidor)
 *       400:
 *         description: Datos inválidos o stock insuficiente
 *       401:
 *         description: No autorizado
 *       404:
 *         description: Producto no disponible
 */
router.post('/', verificarToken, ctrl.crear);

/**
 * @openapi
 * /api/pedidos:
 *   get:
 *     summary: Lista los pedidos (propios para cliente, todos para admin)
 *     tags: [Pedidos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Arreglo de pedidos con su detalle
 *       401:
 *         description: No autorizado
 */
router.get('/', verificarToken, ctrl.listar);

/**
 * @openapi
 * /api/pedidos/{id}:
 *   get:
 *     summary: Obtiene el detalle de un pedido por id
 *     tags: [Pedidos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Pedido encontrado
 *       401:
 *         description: No autorizado
 *       403:
 *         description: Acceso prohibido
 *       404:
 *         description: El pedido no existe
 */
router.get('/:id', verificarToken, ctrl.obtener);

/**
 * @openapi
 * /api/pedidos/{id}/estado:
 *   patch:
 *     summary: Cambia el estado de un pedido (solo admin)
 *     tags: [Pedidos]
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
 *             required: [estado]
 *             properties:
 *               estado:
 *                 type: string
 *                 enum: [pendiente, preparando, entregado, cancelado]
 *     responses:
 *       200:
 *         description: Estado actualizado
 *       400:
 *         description: Estado inválido
 *       401:
 *         description: No autorizado
 *       403:
 *         description: Acceso prohibido
 *       404:
 *         description: El pedido no existe
 */
router.patch('/:id/estado', verificarToken, soloAdmin, ctrl.actualizarEstado);

/**
 * @openapi
 * /api/pedidos/{id}:
 *   delete:
 *     summary: Cancela lógicamente un pedido y devuelve el stock en transacción
 *     tags: [Pedidos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Pedido cancelado y stock devuelto
 *       400:
 *         description: No se puede cancelar en el estado actual
 *       401:
 *         description: No autorizado
 *       403:
 *         description: Acceso prohibido
 *       404:
 *         description: El pedido no existe
 */
router.delete('/:id', verificarToken, ctrl.cancelar);

module.exports = router;
