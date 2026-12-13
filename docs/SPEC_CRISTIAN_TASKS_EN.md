# Technical Specification — Cristian's Deliverables (Issues #19 – #24)

> **Project:** Miga Madre Panadería — Full-Stack Web Application (ACA Ingeniería Web · CUN)
> **Owner:** Cristian (`CristianLopez3`) — Database, Backend Core & REST Definition
> **Source Contracts:** [`../AGENTS.md`](../AGENTS.md) · [`../bd/SPEC_BD.md`](../bd/SPEC_BD.md) · [`../backend/SPEC_BACKEND.md`](../backend/SPEC_BACKEND.md) · [`../rest/SPEC_REST.md`](../rest/SPEC_REST.md)
> **Branch:** `feat/cristian-bd-backend-core`

---

## 1. Scope & Issue Mapping

This specification defines the complete engineering design and acceptance criteria for all six deliverables assigned to Cristian in the repository backlog:

| GitHub Issue | Deliverable | Target Files |
| --- | --- | --- |
| **#19 — MER** | 6-table Entity-Relationship Diagram (editable + 200% PNG export) | `bd/mer/MER.drawio`, `docs/MER.drawio`, `docs/MER.png` |
| **#20 — Schema & Seed** | PostgreSQL 16 DDL with constraints & initial seed with real bcrypt hashes | `bd/schema.sql`, `bd/seed.sql` |
| **#21 — Backend Base & Productos CRUD** | Layered Express app, PG connection pool, health endpoints, `/api/productos` CRUD | `backend/package.json`, `backend/src/config/db.js`, `backend/src/utils/AppError.js`, `backend/src/utils/authBridge.js`, `backend/src/middlewares/errorHandler.js`, `backend/src/app.js`, `backend/src/server.js`, `backend/src/{routes,controllers,services,repositories}/productos*.js` |
| **#22 — Pedidos, Menú & Horarios** | Transactional `/api/pedidos`, grouped `/api/menu`, `/api/horarios` GET/PUT | `backend/src/{routes,controllers,services,repositories}/{pedidos,menu,horarios}*.js` |
| **#23 — Global Errors & Swagger** | Unified `{ error, mensaje }` envelope + interactive Swagger UI at `/api-docs` | `backend/src/middlewares/errorHandler.js`, `backend/src/config/swagger.js`, `@openapi` JSDoc across `backend/src/routes/*.js` |
| **#24 — Unit Tests** | Jest unit test suite covering `PA-01`, `PA-02`, `PA-03` + validation helpers | `backend/tests/unit/pedido.test.js` |

### Explicitly Out of Scope (Owned by Other Teammates)
- `backend/src/middlewares/auth.js`, `routes/auth.js`, `routes/reservas.js`, `tests/integracion.test.js`, `Dockerfile`, `.dockerignore`, `docker-compose.yml`, `.github/workflows/{ci,deploy}.yml` → **Leonardo** (Issues #25–#31).
- `frontend/` SPA → **Caren** (Issues #10–#18).
- `qa/` test matrix & `docs/Informe-ACA.docx` → **Yurany** (Issues #4–#9).

---

## 2. Issue #19 — Entity-Relationship Diagram (MER)

### 2.1 Entities & Relationships
The relational model contains **6 tables** in PostgreSQL 16 (`panaderia`):

1. **`usuarios`** (`id` PK, `nombre`, `correo` UQ, `contrasena`, `rol` CHECK `cliente|admin`)
2. **`productos`** (`id` PK, `nombre`, `descripcion`, `precio` > 0, `stock` >= 0, `categoria`, `imagen_url`, `disponible`)
3. **`pedidos`** (`id` PK, `usuario_id` FK → `usuarios.id`, `fecha`, `estado` CHECK `pendiente|preparando|entregado|cancelado`, `total`)
4. **`detalle_pedido`** (`id` PK, `pedido_id` FK → `pedidos.id` ON DELETE CASCADE, `producto_id` FK → `productos.id` RESTRICT, `cantidad` > 0, `precio_unitario`)
5. **`horarios`** (`id` PK, `dia_semana` UQ 0..6, `hora_apertura`, `hora_cierre` > apertura, `cupo_por_franja` > 0, `activo`)
6. **`reservas`** (`id` PK, `usuario_id` FK → `usuarios.id`, `fecha`, `hora`, `num_personas` 1..10, `estado` CHECK `pendiente|confirmada|cancelada`, `notas`)

### 2.2 Cardinalities & Visual Requirements
- `usuarios` **1 : N** `pedidos`
- `pedidos` **1 : N** `detalle_pedido`
- `productos` **1 : N** `detalle_pedido`
- `usuarios` **1 : N** `reservas`
- `horarios` has **no direct FK** — include an explicit diagram note stating it is queried by `dia_semana` (`0 = domingo` .. `6 = sábado`) to validate reservation availability and business hours.
- Export valid Draw.io XML (`bd/mer/MER.drawio` and `docs/MER.drawio`) and a crisp high-resolution raster image (`docs/MER.png`, >= 1800px wide) suitable for the final PDF report.

---

## 3. Issue #20 — Database DDL (`bd/schema.sql`) & Seed (`bd/seed.sql`)

### 3.1 Schema Constraints (`bd/schema.sql`)
- Exact table and column names in `snake_case` (immutable contract).
- Enforce domain integrity at the database layer (`NOT NULL`, `UNIQUE`, `DEFAULT`, `CHECK`, `REFERENCES`).
- `detalle_pedido.pedido_id` uses `ON DELETE CASCADE`; `detalle_pedido.producto_id` uses default `NO ACTION` / `RESTRICT` so PostgreSQL raises error code `23503` if an admin attempts to delete a product already referenced in an order.

### 3.2 Initial Seed (`bd/seed.sql`)
1. **Demo Users (inserted first):**
   - `admin@panaderia.com` / `Admin12345` (`rol = 'admin'`)
   - `cliente@panaderia.com` / `Cliente12345` (`rol = 'cliente'`)
   - Passwords **must** be real `bcrypt` cost-10 hashes (`$2b$10$...`) generated with Node's `bcrypt` library — never plaintext or placeholder strings.
2. **Products (at least 8 products across 4 categories — satisfies both Issue #20 and Plan ACA):**
   - **Mandatory Invariant:** Product `id = 1` (`Pan de bono`) **must** have `stock >= 50` and `disponible = true` (required by Bruno requests `10` and `11`).
   - Categories: `Panes`, `Salados`, `Postres`, `Bebidas` (8+ items inspired by the Plan ACA seed + Miga Madre artisanal catalog).
3. **Business Hours (`horarios`):**
   - All 7 days (`dia_semana` `0` through `6`, where `0 = domingo`, `1 = lunes`, ..., `6 = sábado`) preloaded with `activo = true`, `cupo_por_franja = 20`, and valid `hora_cierre > hora_apertura` (required by Bruno `13` asserting `length === 7` and Bruno `14` booking Tuesday `2027-06-15 10:00`).

---

## 4. Issue #21 — Backend Foundation & Productos CRUD

### 4.1 Tech Stack & Scripts (`backend/package.json`)
- **Runtime:** Node.js (CommonJS).
- **Production dependencies:** `express`, `pg`, `cors`, `dotenv`, `bcrypt`, `jsonwebtoken`, `swagger-ui-express`, `swagger-jsdoc`.
- **Dev dependencies:** `jest`, `supertest`, `nodemon`.
- **Scripts:**
  - `start`: `node src/server.js`
  - `dev`: `nodemon src/server.js`
  - `test`: `jest`

### 4.2 Layered Architecture
```text
HTTP Request
  -> routes/*.js        (HTTP verbs, auth middleware, @openapi JSDoc)
  -> controllers/*.js   (extract req params/query/body/user, HTTP status & JSON response)
  -> services/*.js      (pure business logic, input validation, calculations, transactions)
  -> repositories/*.js  (parameterized SQL $1, $2... via pg Pool)
  -> PostgreSQL 16
```
- **Separation of `app.js` and `server.js`:** `src/app.js` configures and exports the Express app without calling `app.listen()`, allowing Supertest (`PA-04..PA-06`) to test routes without opening network sockets.
- **Health Checks:** `GET /api/salud` (Plan ACA) and `GET /api/health` (Issue #21 alias) both return `200 { "ok": true }`.
- **CORS:** Configured via `process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',').map(s => s.trim()) : '*'`.

### 4.3 Conflict-Free Auth Middleware Integration (`src/utils/authBridge.js`)
Because `backend/src/middlewares/auth.js` is exclusively owned by Leonardo (Issue #26), Cristian's code **must not create or edit `src/middlewares/auth.js`**. Instead, `src/utils/authBridge.js`:
1. Dynamically checks if `../middlewares/auth.js` exists; if present, delegates `verificarToken` and `soloAdmin` directly to Leonardo's implementation.
2. Until Leonardo merges Issue #26, provides a contract-identical fallback using `jsonwebtoken` (reading `process.env.JWT_SECRET` dynamically at request time) and `AppError(401)` / `AppError(403)`.
This ensures zero merge conflicts with Leonardo while guaranteeing full RBAC enforcement (`401`/`403`) immediately.

### 4.4 Productos Endpoints (`/api/productos`)
| Method | Route | Access | Behavior & Status Codes |
| --- | --- | --- | --- |
| `GET` | `/api/productos` | Public | `200` JSON array ordered by `id ASC`. |
| `GET` | `/api/productos/:id` | Public | Validates positive integer `id` (`400` if non-numeric), `200` product object or `404` (`El producto no existe`). |
| `POST` | `/api/productos` | Admin | Validates via `validarProducto(d)` (`nombre` non-empty, `precio` number > 0, `stock` integer >= 0, `categoria` non-empty) → `400` with concatenated messages on failure; `201` created product (including `id`). |
| `PUT` | `/api/productos/:id` | Admin | Validates payload (`400`), checks existence (`404`), updates row and returns `200` updated product. |
| `DELETE` | `/api/productos/:id` | Admin | Checks existence (`404`); catches PostgreSQL FK violation `err.code === '23503'` and throws `AppError(400, 'No se puede eliminar un producto con pedidos; márcalo como no disponible')`; returns `200 { mensaje: 'Producto eliminado correctamente' }`. |

---

## 5. Issue #22 — Pedidos, Menú & Horarios

### 5.1 Pedidos (`/api/pedidos`)
- **Pure Service Functions (`src/services/pedidoService.js`):**
  - `calcularTotal(items)`: computes `items.reduce((sum, i) => sum + Number(i.precio) * i.cantidad, 0)`.
  - `validarStock(producto, cantidad)`: throws `new AppError(400, \`Stock insuficiente de ${producto.nombre}: quedan ${producto.stock}\`)` if `cantidad > producto.stock`.
- **`POST /api/pedidos` (Authenticated Client/User):**
  - Reads `req.usuario.id`.
  - Validates `items` is a non-empty array where each item has a positive integer `producto_id` and positive integer `cantidad` (`400` otherwise).
  - Executes inside a PostgreSQL transaction (`const client = await pool.connect()`):
    1. `BEGIN`
    2. For each item: `SELECT id, nombre, precio, stock, disponible FROM productos WHERE id = $1 FOR UPDATE`. If missing or `!disponible` → `404`. Calls `validarStock(producto, item.cantidad)` (`400` on shortage). Uses `Number(producto.precio)` from DB (never client price). Executes `UPDATE productos SET stock = stock - $1 WHERE id = $2`.
    3. Computes `total = calcularTotal(detalles)`.
    4. Inserts into `pedidos (usuario_id, total) RETURNING *` and inserts every line into `detalle_pedido (pedido_id, producto_id, cantidad, precio_unitario)`.
    5. `COMMIT` and responds `201` with created order (including `id`, `total`, and `detalles`).
    6. On any error: `ROLLBACK` and rethrows. Always calls `client.release()` in `finally`.
- **`GET /api/pedidos` (Authenticated):**
  - `admin`: returns all orders (`JOIN usuarios` to include `usuario_nombre` / `usuario_correo`), ordered by `fecha DESC, id DESC`, each enriched with `detalles`.
  - `cliente`: returns only `WHERE p.usuario_id = $1`, enriched with `detalles`.
- **`GET /api/pedidos/:id` (Authenticated):**
  - `404` if order does not exist; `403` if `req.usuario.rol !== 'admin'` and `pedido.usuario_id !== req.usuario.id`; `200` order object with `detalles` array.
- **`PATCH /api/pedidos/:id/estado` (Admin):**
  - Validates `estado` ∈ `['pendiente', 'preparando', 'entregado', 'cancelado']` (`400` otherwise).
  - `404` if not found; `200` updated order.
- **`DELETE /api/pedidos/:id` (Authenticated — Logical Cancel):**
  - Does **not** physically delete the row.
  - Inside a transaction (`BEGIN` ... `COMMIT`): locks order (`FOR UPDATE`), returns `404` if missing, `403` if client tries to cancel another user's order, `400` if already `'cancelado'` or (for client) `estado !== 'pendiente'`.
  - Updates `pedidos.estado = 'cancelado'` and restores `productos.stock = stock + cantidad` for every row in `detalle_pedido`.
  - Responds `200` with `{ mensaje: 'Pedido cancelado correctamente', pedido }`.

### 5.2 Menú (`/api/menu`)
- **`GET /api/menu` (Public):**
  - Queries products where `disponible = true` (supports optional `?categoria=` and `?q=` search filters while preserving full unfiltered behavior by default).
  - Groups rows into an object keyed by `categoria`: `{ "Panes": [...], "Salados": [...], "Postres": [...], "Bebidas": [...] }`.
  - Responds `200`.

### 5.3 Horarios (`/api/horarios`)
- **`GET /api/horarios` (Public):**
  - Returns `200` JSON array of all 7 days ordered by `dia_semana ASC`.
- **`PUT /api/horarios/:id` (Admin):**
  - Accepts `{ hora_apertura, hora_cierre, cupo_por_franja, activo }`.
  - Validates valid `HH:MM` (or `HH:MM:SS`) time strings, `hora_cierre > hora_apertura`, `cupo_por_franja` integer `> 0`, and boolean `activo` (`400` on failure).
  - `404` if `id` does not exist; `200` updated schedule row.

---

## 6. Issue #23 — Unified Error Handling & Swagger UI (`/api-docs`)

### 6.1 Error Envelope (`src/utils/AppError.js` & `src/middlewares/errorHandler.js`)
- Every `4xx` / `5xx` error returns:
  ```json
  { "error": "<Short Title>", "mensaje": "<User-friendly explanation>" }
  ```
- Status title mapping: `400` (`Solicitud inválida`), `401` (`No autorizado`), `403` (`Acceso prohibido`), `404` (`No encontrado`), `500` (`Error interno`).
- Unexpected `500` errors log via `console.error(err)` and return generic `mensaje: 'Ocurrió un error inesperado en el servidor'` (zero stack-trace leakage).
- Malformed JSON body (`SyntaxError` from `express.json()`) is caught and normalized to `400 { error: 'Solicitud inválida', mensaje: 'El cuerpo JSON no es válido' }`.
- No controller may call `res.status(500)` directly.

### 6.2 Swagger UI (`src/config/swagger.js` mounted at `/api-docs`)
- Built with `swagger-ui-express` + `swagger-jsdoc` (OpenAPI `3.0.0`).
- Defines `components.securitySchemes.bearerAuth` (`type: 'http', scheme: 'bearer', bearerFormat: 'JWT'`) and reusable schemas (`ErrorResponse`, `Producto`, `Pedido`, `Horario`).
- Scans `./src/routes/*.js` so Leonardo's future `auth.js` and `reservas.js` JSDoc annotations are automatically included once merged.
- All of Cristian's routes (`salud`, `productos`, `menu`, `pedidos`, `horarios`) are fully annotated with `@openapi` parameters, request bodies, security requirements, and response codes.

---

## 7. Issue #24 — Automated Unit Tests (`backend/tests/unit/pedido.test.js`)

All unit tests run via `npm test` inside `backend/` with **zero external database requirement**:

| Test ID | Description | Assertion |
| --- | --- | --- |
| **PA-01** | `calcularTotal` computes order total correctly | `[{ precio: 1500, cantidad: 2 }, { precio: 3000, cantidad: 1 }]` → `6000` |
| **PA-02** | `validarStock` rejects quantity exceeding stock without mutating stock | `validarStock({ nombre: 'Pan', stock: 3 }, 5)` throws `AppError` with `status: 400` and message matching `/Stock insuficiente/`; `producto.stock` remains `3` |
| **PA-03** | `errorHandler` maps unexpected errors to `500` with `{ error, mensaje }` | `res.status(500)` and `res.json({ error: String, mensaje: String })` without leaking stack traces |
| **Extra** | `validarProducto` & `agruparMenu` | Rejects negative price/stock & missing fields; groups only available products by category |

---

## 8. Verification Plan

1. **MER (#19):** Confirm `bd/mer/MER.drawio`, `docs/MER.drawio` (valid XML), and `docs/MER.png` (high-res rendered image) exist and show all 6 tables, PK/FK, cardinalities, and the `horarios` note.
2. **SQL (#20):** Verify `bd/schema.sql` and `bd/seed.sql` syntax, real `$2b$10$` bcrypt hashes (`bcrypt.compareSync('Admin12345', hash) === true`), product `id = 1` with `stock >= 50`, >= 8 products across 4 categories, and 7 `horarios` rows (`0..6`).
3. **Backend & Swagger (#21–#23):** Install dependencies (`npm install`), verify `GET /api/salud`, `GET /api/health`, `GET /api-docs` (OpenAPI spec JSON valid with all endpoints documented), and `404` unknown route error envelope via Supertest smoke verification.
4. **Unit Tests (#24):** Run `npm test` inside `backend/` and confirm all tests (`PA-01`, `PA-02`, `PA-03`, and helper tests) pass in green.
