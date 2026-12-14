const router = require('express').Router();
const ctrl = require('../controllers/menuController');

/**
 * @openapi
 * /api/menu:
 *   get:
 *     summary: Obtiene el menú público agrupado por categoría (solo disponibles)
 *     tags: [Menú]
 *     parameters:
 *       - in: query
 *         name: categoria
 *         required: false
 *         schema:
 *           type: string
 *         description: Filtra por categoría exacta (insensible a mayúsculas)
 *       - in: query
 *         name: q
 *         required: false
 *         schema:
 *           type: string
 *         description: Búsqueda por nombre o descripción
 *     responses:
 *       200:
 *         description: Objeto JSON cuyas claves son las categorías y valores los arreglos de productos
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               additionalProperties:
 *                 type: array
 *                 items:
 *                   $ref: '#/components/schemas/Producto'
 */
router.get('/', ctrl.obtener);

module.exports = router;
