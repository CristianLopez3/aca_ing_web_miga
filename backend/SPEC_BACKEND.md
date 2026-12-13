# SPEC_BACKEND — Especificación Técnica del Backend (Node.js + Express)

> **Fuente oficial:** [`../Plan_ACA_Ingenieria_Web_Equipo_Detallado.md`](../Plan_ACA_Ingenieria_Web_Equipo_Detallado.md) (Secciones 2, 6.2, 6.5, Acuerdos técnicos, Cristian Pasos 4–9 y Leonardo Pasos 3–6).
> **Agentes responsables:** Subagente Backend Core (Cristian) y Subagente Auth/Reservas/Docker (Leonardo) — ver [`./AGENTS.md`](./AGENTS.md).
> **Contratos relacionados:** [`../bd/SPEC_BD.md`](../bd/SPEC_BD.md) y [`../rest/SPEC_REST.md`](../rest/SPEC_REST.md).

---

## 1. Stack y dependencias (`backend/package.json`)

- **Runtime:** Node.js 22 LTS (CommonJS).
- **Dependencias de producción:**
  `express`, `pg`, `cors`, `dotenv`, `bcrypt`, `jsonwebtoken`, `swagger-ui-express`, `swagger-jsdoc`.
- **Dependencias de desarrollo:**
  `jest`, `supertest`, `nodemon`.
- **Scripts obligatorios:**
  ```json
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js",
    "test": "jest"
  }
  ```

---

## 2. Estructura de carpetas y capas

```text
backend/
├── .env.example          # Plantilla versionada (NUNCA subir .env)
├── .dockerignore         # Excluye node_modules, .env, tests
├── Dockerfile            # Imagen node:22-alpine (puerto 3000)
├── package.json
├── package-lock.json     # Obligatorio en Git para npm ci
├── src/
│   ├── app.js            # Configura Express, CORS, Swagger, rutas, 404 y errorHandler (sin listen)
│   ├── server.js         # Arranca app.listen(PORT)
│   ├── config/
│   │   └── db.js         # Pool de PostgreSQL via DATABASE_URL
│   ├── middlewares/
│   │   ├── auth.js       # verificarToken y soloAdmin (Subagente B)
│   │   └── errorHandler.js # Middleware global de errores (Subagente A)
│   ├── utils/
│   │   └── AppError.js   # Clase Error con propiedad status HTTP
│   ├── routes/
│   │   ├── auth.js       # Subagente B
│   │   ├── productos.js  # Subagente A
│   │   ├── menu.js       # Subagente A
│   │   ├── pedidos.js    # Subagente A
│   │   ├── horarios.js   # Subagente A
│   │   └── reservas.js   # Subagente B
│   ├── controllers/      # 1 controlador por recurso
│   ├── services/         # Reglas de negocio puras y validaciones
│   └── repositories/     # Consultas SQL parametrizadas ($1, $2...)
└── tests/
    ├── pedido.test.js      # PA-01, PA-02, PA-03 (unitarias — Subagente A)
    └── integracion.test.js # PA-04, PA-05, PA-06 (integración — Subagente B)
```

---

## 3. Componentes transversales

### 3.1 Conexión a PostgreSQL (`src/config/db.js`)
- Crea una instancia única `new Pool({ connectionString: process.env.DATABASE_URL })` tras cargar `dotenv`.
- Exporta `pool`.

### 3.2 Manejo global de errores (`src/utils/AppError.js` y `src/middlewares/errorHandler.js`)
- `AppError(status, mensaje)` extiende `Error` guardando `this.status = status`.
- `errorHandler(err, req, res, next)`:
  - `status = err.status || 500`.
  - Si `status === 500`: registra `console.error(err)` y responde `mensaje: 'Ocurrió un error inesperado en el servidor'` (nunca filtra detalles internos).
  - Mapa de títulos por código:
    - `400`: `'Solicitud inválida'`
    - `401`: `'No autorizado'`
    - `403`: `'Acceso prohibido'`
    - `404`: `'No encontrado'`
    - `500`: `'Error interno'`
  - Formato JSON siempre idéntico: `{ "error": "<titulo>", "mensaje": "<texto>" }`.
- Ruta comodín 404 antes de `errorHandler`: `app.use((req, res, next) => next(new AppError(404, 'Ruta no encontrada')));`.

### 3.3 Aplicación base (`src/app.js`)
- Habilita `cors({ origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : '*' })`.
- Habilita `express.json()`.
- Endpoint de salud obligatorio: `GET /api/salud` → `200 { "ok": true }`.
- Monta Swagger UI en `/api-docs` antes de las rutas de negocio.
- Monta las 6 rutas de negocio (`/api/auth`, `/api/productos`, `/api/menu`, `/api/pedidos`, `/api/horarios`, `/api/reservas`).
- Cierra con el manejador 404 y `errorHandler`.

---

## 4. Especificación detallada por módulo

### 4.1 Módulo `auth` (Subagente B — Leonardo)
1. **Middleware `verificarToken` (`src/middlewares/auth.js`):**
   - Lee `req.headers.authorization`; exige formato `Bearer <token>`. Si falta → `AppError(401, 'Debes iniciar sesión')`.
   - Verifica firma con `jwt.verify(token, process.env.JWT_SECRET)` (leer `process.env.JWT_SECRET` dinámicamente). Si falla o expiró → `AppError(401, 'La sesión no es válida o expiró')`.
   - Adjunta el payload en `req.usuario` (`{ id, nombre, rol }`) y llama `next()`.
2. **Middleware `soloAdmin` (`src/middlewares/auth.js`):**
   - Si `!req.usuario || req.usuario.rol !== 'admin'` → `AppError(403, 'Esta acción es solo para administradores')`.
3. **`POST /api/auth/register` (Público):**
   - Valida `nombre` no vacío, `correo` con formato email válido, `contrasena` con mínimo 8 caracteres (`400` si falla).
   - Consulta existencia de correo vía `pool.query`; si ya existe → `AppError(400, 'El correo ya está registrado')`.
   - Cifra contraseña con `await bcrypt.hash(contrasena, 10)`.
   - Inserta con `rol = 'cliente'` **siempre** (ignora cualquier campo `rol` enviado en el body).
   - Responde `201` con `{ id, nombre, correo, rol }` (sin `contrasena`).
4. **`POST /api/auth/login` (Público):**
   - Valida presencia de `correo` y `contrasena` (`400` si faltan).
   - Busca usuario por `correo` usando `pool.query` (no `pool.connect`).
   - Compara con `await bcrypt.compare(contrasena, usuario.contrasena)`.
   - Si no existe o no coincide → `AppError(401, 'Correo o contraseña incorrectos')` (mensaje idéntico en ambos casos para no enumerar usuarios).
   - Firma JWT con `{ id, nombre, rol }`, `process.env.JWT_SECRET`, `{ expiresIn: '2h' }`.
   - Responde `200` con `{ token, usuario: { id, nombre, correo, rol } }`.

### 4.2 Módulo `productos` (Subagente A — Cristian)
- **`GET /api/productos` (Público):** `200` con arreglo ordenado por `id`.
- **`GET /api/productos/:id` (Público):** `200` con producto o `404` (`'El producto no existe'`).
- **`POST /api/productos` (Admin — `verificarToken, soloAdmin`):**
  - Valida en servicio `validarProducto(d)`:
    - `nombre` obligatorio no vacío.
    - `precio`: número `> 0`.
    - `stock`: entero `>= 0`.
    - `categoria`: obligatoria no vacía.
  - Si hay errores → `AppError(400, errores.join('. '))`.
  - Responde `201` con el producto creado (incluye `id`).
- **`PUT /api/productos/:id` (Admin):**
  - Misma validación (`400`), verifica existencia (`404`), actualiza y responde `200` con producto actualizado.
- **`DELETE /api/productos/:id` (Admin):**
  - Verifica existencia (`404`).
  - Si PostgreSQL lanza código `23503` (referenciado en `detalle_pedido`), captura y lanza `AppError(400, 'No se puede eliminar un producto con pedidos; márcalo como no disponible')`.
  - Si elimina correctamente → `200` con `{ mensaje: 'Producto eliminado' }`.

### 4.3 Módulo `menu` (Subagente A — Cristian)
- **`GET /api/menu` (Público):**
  - Obtiene todos los productos con `disponible = true` ordenados por `id`.
  - Agrupa con `reduce` en un objeto cuya clave es `categoria`:
    `{ "Panes": [...], "Bebidas": [...] }`.
  - Responde `200`.

### 4.4 Módulo `pedidos` (Subagente A — Cristian)
- **Funciones puras exportadas en `src/services/pedidoService.js` (para `PA-01` y `PA-02`):**
  - `calcularTotal(items)`: `items.reduce((suma, i) => suma + i.precio * i.cantidad, 0)`.
  - `validarStock(producto, cantidad)`: si `cantidad > producto.stock` lanza `new AppError(400, \`Stock insuficiente de ${producto.nombre}: quedan ${producto.stock}\`)`.
- **`POST /api/pedidos` (`verificarToken`):**
  - Lee `usuarioId = req.usuario.id`.
  - Valida que `items` sea arreglo no vacío y cada `item.cantidad` entero `> 0` (`400`).
  - Abre transacción con `const client = await pool.connect()`:
    1. `BEGIN`.
    2. Por cada item: `SELECT id, nombre, precio, stock, disponible FROM productos WHERE id = $1 FOR UPDATE`. Si `!producto || !producto.disponible` → `404`. Ejecuta `validarStock(producto, item.cantidad)`. Usa `Number(producto.precio)` desde BD (jamás desde el cliente). Descuenta stock (`UPDATE productos SET stock = stock - $1 WHERE id = $2`).
    3. Calcula `total = calcularTotal(detalles)`.
    4. Inserta en `pedidos` (`RETURNING *`) e inserta cada línea en `detalle_pedido`.
    5. `COMMIT` y responde `201` con el pedido creado (incluye `id` y `total`).
    6. En error: `ROLLBACK` y relanza `e`. En `finally`: `client.release()`.
- **`GET /api/pedidos` (`verificarToken`):**
  - Si `req.usuario.rol === 'admin'`: devuelve todos los pedidos (con `JOIN usuarios` para incluir nombre del cliente), ordenados por fecha descendente.
  - Si `cliente`: devuelve solo `WHERE usuario_id = req.usuario.id`.
- **`GET /api/pedidos/:id` (`verificarToken`):**
  - Si no existe → `404`.
  - Si es `cliente` y `pedido.usuario_id !== req.usuario.id` → `403`.
  - Incluye el arreglo `detalles` (productos, cantidades, precios unitarios). Responde `200`.
- **`PATCH /api/pedidos/:id/estado` (`verificarToken, soloAdmin`):**
  - Valida `estado` en `['pendiente', 'preparando', 'entregado', 'cancelado']` (`400` si no).
  - `404` si el pedido no existe. Responde `200` con el pedido actualizado.
- **`DELETE /api/pedidos/:id` (`verificarToken`):**
  - `404` si no existe.
  - Cliente solo puede cancelar pedidos propios (`403` si es ajeno) y solo si `estado === 'pendiente'` (`400` si ya está en otro estado).
  - Dentro de transacción: cambia `estado = 'cancelado'` (no borra la fila) y devuelve el stock sumando `cantidad` de cada fila de `detalle_pedido` a `productos.stock`. Responde `200`.

### 4.5 Módulo `horarios` (Subagente A — Cristian)
- **`GET /api/horarios` (Público):** `200` con el arreglo de los 7 horarios ordenado por `dia_semana ASC`.
- **`PUT /api/horarios/:id` (`verificarToken, soloAdmin`):**
  - Recibe `{ hora_apertura, hora_cierre, cupo_por_franja, activo }`.
  - Valida `hora_cierre > hora_apertura` y `cupo_por_franja` entero `> 0` (`400` si falla).
  - `404` si el `id` no existe. Responde `200` con el horario actualizado.

### 4.6 Módulo `reservas` (Subagente B — Leonardo)
- **Reglas de fecha y hora (Zona horaria Colombia):**
  - Día de la semana de `fecha` (`AAAA-MM-DD`): `new Date(fecha + 'T12:00:00Z').getUTCDay()` (`0` = domingo .. `6` = sábado).
  - Fecha de hoy en Colombia: `new Date().toLocaleDateString('en-CA', { timeZone: 'America/Bogota' })` (formato `AAAA-MM-DD`, comparable lexicográficamente).
  - Franjas: intervalos exactos de 1 hora desde `hora_apertura` hasta estrictamente antes de `hora_cierre` (ej. `08:00` a `12:00` → `08:00`, `09:00`, `10:00`, `11:00`).
- **`GET /api/reservas/disponibilidad?fecha=AAAA-MM-DD` (Público):**
  - Si falta `fecha` o no cumple `/^\d{4}-\d{2}-\d{2}$/` → `400`.
  - Consulta horario activo para ese `dia_semana`. Si no existe o `activo = false` → `200 []`.
  - Para cada franja calcula `ocupados = SUM(num_personas)` de reservas no canceladas en `(fecha, hora)` y devuelve `[{ "hora": "08:00", "cupos_libres": N }, ...]`.
- **`POST /api/reservas` (`verificarToken`):**
  - Recibe `{ fecha, hora, num_personas, notas }`.
  - **Orden estricto de validaciones (`400` ante el primer fallo):**
    1. Campos obligatorios y formatos (`fecha` `AAAA-MM-DD`, `hora` `HH:MM`).
    2. `fecha >= hoyColombia` (no fechas pasadas).
    3. `num_personas` entero entre `1` y `10`.
    4. **PRIMERA consulta SQL (`pool.query`):** buscar horario del `dia_semana`. Validar que existe y `activo === true` *(este orden es requisito de la prueba automatizada `PA-06`)*.
    5. Validar que `hora` corresponde a una franja exacta (`>= hora_apertura`, `< hora_cierre`, minutos en `:00` o alineada a las franjas generadas).
    6. **SEGUNDA consulta SQL (`pool.query`):** calcular `ocupados` para `(fecha, hora)` con `estado <> 'cancelada'` y validar `ocupados + num_personas <= horario.cupo_por_franja`.
  - Inserta con `usuario_id = req.usuario.id`, `estado = 'pendiente'` y responde `201` con la reserva creada.
- **`GET /api/reservas` (`verificarToken`):**
  - Cliente: solo las suyas (`WHERE usuario_id = req.usuario.id`). Admin: todas (con `JOIN usuarios` para mostrar el nombre). Ordenadas por `fecha, hora`.
- **`PATCH /api/reservas/:id/estado` (`verificarToken, soloAdmin`):**
  - Recibe `{ estado }` ∈ `['confirmada', 'cancelada']` (`400` para cualquier otro valor). `404` si no existe. Responde `200`.
- **`DELETE /api/reservas/:id` (`verificarToken`):**
  - Cliente solo cancela las suyas; admin cualquiera. Cambia `estado = 'cancelada'` (no borra fila). Si no existe o no pertenece al cliente → `404`. Responde `200`.

---

## 5. Documentación Swagger / OpenAPI (`/api-docs`)

- Configurar `swagger-ui-express` + `swagger-jsdoc` en `src/app.js` con:
  - `openapi: '3.0.0'`, `info: { title: 'API Panadería Miga Madre', version: '1.0.0' }`.
  - `components.securitySchemes.bearerAuth`: `{ type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }`.
  - `apis: ['./src/routes/*.js']`.
- Cada ruta lleva comentario JSDoc `@openapi`; las rutas protegidas declaran `security: [{ bearerAuth: [] }]`.

---

## 6. Pruebas automatizadas (`backend/tests/`)

| ID | Archivo | Tipo | Qué valida |
| --- | --- | --- | --- |
| **PA-01** | `tests/pedido.test.js` | Unitaria (Jest) | `calcularTotal([{ precio: 1500, cantidad: 2 }, { precio: 3000, cantidad: 1 }]) === 6000` |
| **PA-02** | `tests/pedido.test.js` | Unitaria (Jest) | `validarStock({ nombre: 'Pan', stock: 3 }, 5)` lanza `'Stock insuficiente'` |
| **PA-03** | `tests/pedido.test.js` | Unitaria (Jest) | `errorHandler(new Error('falló algo'), ...)` responde `500` con `{ error: String, mensaje: String }` |
| **PA-04** | `tests/integracion.test.js` | Integración (Supertest + mock DB) | `POST /api/auth/login` válido devuelve `200` y `token` definido |
| **PA-05** | `tests/integracion.test.js` | Integración (Supertest + mock DB) | `POST /api/productos` con token de rol `cliente` devuelve `401` o `403` |
| **PA-06** | `tests/integracion.test.js` | Integración (Supertest + mock DB) | `POST /api/reservas` a las `03:00` (horario `08:00..18:00`) devuelve `400` |

> Las pruebas de integración simulan `../src/config/db` con `jest.mock('../src/config/db', () => ({ query: jest.fn() }))`, por lo que `npm test` debe pasar al 100% sin levantar PostgreSQL.

---

## 7. Contenerización (`backend/Dockerfile` y `.dockerignore`)

- `backend/Dockerfile`:
  ```dockerfile
  FROM node:22-alpine
  WORKDIR /app
  COPY package*.json ./
  RUN npm ci --omit=dev
  COPY src ./src
  EXPOSE 3000
  CMD ["node", "src/server.js"]
  ```
- `backend/.dockerignore`: excluir `node_modules`, `.env`, `tests`.

---

## 8. Criterios de aceptación (Checklist Backend)

- [ ] Los 20 endpoints del contrato (`rest/SPEC_REST.md`) + `GET /api/salud` responden con los códigos HTTP exactos (`200`, `201`, `400`, `401`, `403`, `404`, `500`).
- [ ] Middlewares `verificarToken` y `soloAdmin` protegen todas las rutas de cliente y admin.
- [ ] Creación y cancelación de pedidos ejecutan transacciones atómicas con actualización de stock.
- [ ] Reservas validan hora local de Colombia (`America/Bogota`), horario activo y cupo por franja.
- [ ] `/api-docs` carga Swagger UI con soporte `Authorize` (Bearer JWT).
- [ ] `npm test` pasa las 6 pruebas (`PA-01` a `PA-06`) en verde.
- [ ] La imagen Docker arranca correctamente y responde en el puerto `3000`.
