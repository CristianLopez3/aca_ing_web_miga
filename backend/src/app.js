const express = require('express');
const cors = require('cors');
require('dotenv').config();

const AppError = require('./utils/AppError');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

const corsOrigin = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim())
  : '*';

app.use(cors({ origin: corsOrigin }));
app.use(express.json());

/**
 * @openapi
 * /api/salud:
 *   get:
 *     summary: Verifica el estado de salud de la API
 *     tags: [Salud]
 *     responses:
 *       200:
 *         description: API operativa
 */
app.get('/api/salud', (req, res) => res.json({ ok: true }));
app.get('/api/health', (req, res) => res.json({ ok: true }));

// Cada integrante/módulo agrega únicamente su propia línea de rutas aquí:
// app.use('/api/auth', require('./routes/auth'));
app.use('/api/productos', require('./routes/productos'));
// app.use('/api/menu', require('./routes/menu'));
// app.use('/api/pedidos', require('./routes/pedidos'));
// app.use('/api/horarios', require('./routes/horarios'));
// app.use('/api/reservas', require('./routes/reservas'));

app.use((req, res, next) => next(new AppError(404, 'Ruta no encontrada')));
app.use(errorHandler);

module.exports = app;
