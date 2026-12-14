const router = require('express').Router();
const ctrl = require('../controllers/productosController');
const { verificarToken, soloAdmin } = require('../utils/authBridge');

/**
 * @openapi
 * /api/productos:
 *   get:
 *     summary: Lista todos los productos
 *     tags: [Productos]
 *     responses:
 *       200:
 *         description: Arreglo de productos
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Producto'
 */
router.get('/', ctrl.listar);

/**
 * @openapi
 * /api/productos/{id}:
 *   get:
 *     summary: Obtiene un producto por id
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Producto encontrado
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Producto'
 *       404:
 *         description: El producto no existe
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/:id', ctrl.obtener);

/**
 * @openapi
 * /api/productos:
 *   post:
 *     summary: Crea un nuevo producto (solo admin)
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductoInput'
 *     responses:
 *       201:
 *         description: Producto creado
 *       400:
 *         description: Datos inválidos
 *       401:
 *         description: No autorizado
 *       403:
 *         description: Acceso prohibido (solo admin)
 */
router.post('/', verificarToken, soloAdmin, ctrl.crear);

/**
 * @openapi
 * /api/productos/{id}:
 *   put:
 *     summary: Actualiza un producto existente (solo admin)
 *     tags: [Productos]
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
 *             $ref: '#/components/schemas/ProductoInput'
 *     responses:
 *       200:
 *         description: Producto actualizado
 *       400:
 *         description: Datos inválidos
 *       401:
 *         description: No autorizado
 *       403:
 *         description: Acceso prohibido
 *       404:
 *         description: El producto no existe
 */
router.put('/:id', verificarToken, soloAdmin, ctrl.actualizar);

/**
 * @openapi
 * /api/productos/{id}:
 *   delete:
 *     summary: Elimina un producto sin pedidos asociados (solo admin)
 *     tags: [Productos]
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
 *         description: Producto eliminado
 *       400:
 *         description: Producto referenciado en pedidos
 *       401:
 *         description: No autorizado
 *       403:
 *         description: Acceso prohibido
 *       404:
 *         description: El producto no existe
 */
router.delete('/:id', verificarToken, soloAdmin, ctrl.eliminar);

module.exports = router;
