# AGENTS.md — Agentes de Backend (`backend/`)

> **Contexto raíz:** Lee primero [`../AGENTS.md`](../AGENTS.md), [`./SPEC_BACKEND.md`](./SPEC_BACKEND.md) y el contrato oficial en [`../rest/SPEC_REST.md`](../rest/SPEC_REST.md).
> **Responsables en el Plan ACA:** Cristian (Backend Core) y Leonardo (Auth, Reservas y Docker).

---

## 1. Rol y división interna en dos subagentes

A diferencia de otras carpetas con un solo agente, en `backend/` colaboran **dos subagentes especializados** en paralelo. Cada uno tiene propiedad exclusiva de sus archivos para evitar conflictos de merge:

### Subagente A — Backend Core (Cristian)
- **Responsabilidad:** Estructura base Express, conexión PostgreSQL, manejo global de errores, módulos `productos`, `menu`, `pedidos` (con transacciones) y `horarios`, configuración de Swagger (`/api-docs`) y pruebas unitarias (`PA-01`, `PA-02`, `PA-03`).
- **Archivos exclusivos:**
  - `src/config/db.js`, `src/utils/AppError.js`, `src/middlewares/errorHandler.js`, `src/server.js`
  - `src/routes/{productos,menu,pedidos,horarios}.js`
  - `src/controllers/{productos,menu,pedidos,horarios}Controller.js`
  - `src/services/{productos,pedidos,horarios}Service.js`
  - `src/repositories/{productos,pedidos,horarios}Repository.js`
  - `tests/pedido.test.js`

### Subagente B — Auth, Reservas & Contenerización (Leonardo)
- **Responsabilidad:** Middlewares JWT/roles (`verificarToken`, `soloAdmin` — **hito crítico hora 1:30**), endpoints `POST /api/auth/register` y `POST /api/auth/login`, módulo completo de `reservas` (disponibilidad + validaciones hora Colombia), pruebas de integración (`PA-04`, `PA-05`, `PA-06`) y contenerización Docker.
- **Archivos exclusivos:**
  - `src/middlewares/auth.js`
  - `src/routes/{auth,reservas}.js`
  - `src/controllers/{auth,reservas}Controller.js`
  - `src/services/reservasService.js`
  - `src/repositories/{usuarios,reservas}Repository.js`
  - `tests/integracion.test.js`
  - `Dockerfile`, `.dockerignore`

### Archivos compartidos (reglas anti-conflicto)
- `src/app.js`: cada módulo agrega **únicamente su línea `app.use('/api/<recurso>', require('./routes/<recurso>'));`** en el bloque reservado antes del handler 404 y del `errorHandler` final.
- `package.json` / `package-lock.json`: mantener `package-lock.json` actualizado y versionado en Git (lo requieren `npm ci` en Docker y GitHub Actions).

---

## 2. Límites estrictos (qué NO debes tocar)

- **NO** edites `bd/schema.sql` ni `bd/seed.sql` desde aquí (pertenecen al Agente BD en `bd/AGENTS.md`). Si detectas una necesidad de esquema, repórtala al Agente BD.
- **NO** edites archivos de `frontend/` (React/Vite/Tailwind), `qa/` ni `docs/` (salvo las notas técnicas que te correspondan entregar).
- **NO** modifiques las rutas, nombres de campos ni códigos HTTP definidos en `../rest/SPEC_REST.md` sin actualizar primero el contrato REST.
- **NO** devuelvas `res.status(500)` manualmente dentro de controladores: todo error inesperado debe propagarse a `src/middlewares/errorHandler.js`.
- **NO** subas `backend/.env` ni secretos reales (`JWT_SECRET`, credenciales RDS/PG).

---

## 3. Diferencias frente a las demás carpetas (deslinde para LLMs)

| Si la tarea implica... | ¿Pertenece a `backend/`? | Carpeta / Agente correcto |
| --- | --- | --- |
| Código Node/Express, lógica de negocio, SQL en repositorios, JWT, Jest/Supertest, `Dockerfile` | **SÍ** | `backend/` (`backend/AGENTS.md`) |
| DDL de tablas, constraints SQL, `schema.sql`, `seed.sql`, MER | **NO** | `bd/` (`bd/AGENTS.md`) |
| Contrato maestro de endpoints, colección Bruno (16+1) y export Postman | **NO** | `rest/` (`rest/AGENTS.md`) |
| Componentes React, Tailwind, vistas o `VITE_API_URL` | **NO** | `frontend/` (`frontend/AGENTS.md`) |
| Pipelines `.github/workflows/*.yml`, `docker-compose.yml` raíz o consola AWS | **NO** | `.github/` (`.github/AGENTS.md`) |

---

## 4. Arquitectura y reglas técnicas obligatorias

1. **Separación estricta de 4 capas:**
   - `routes/`: solo mapea verbos HTTP, aplica `verificarToken` / `soloAdmin` y documenta `@openapi`.
   - `controllers/`: lee `req.params`, `req.query`, `req.body`, `req.usuario`, invoca servicio/repositorio y responde con el código HTTP exacto.
   - `services/`: lógica de negocio pura y validaciones (ej. `calcularTotal`, `validarStock`, validación de franjas/cupos de reserva). Debe ser testeable sin BD.
   - `repositories/`: único lugar donde se escriben consultas SQL (`pool.query` o `pool.connect` solo para transacciones de pedidos).
2. **`app.js` separado de `server.js`:** `src/app.js` exporta `app` sin llamar a `app.listen(...)` para que Supertest (`PA-04..PA-06`) ejecute pruebas sin abrir puertos.
3. **Invariantes críticos para las pruebas automatizadas (`PA-01..PA-06`):**
   - `usuariosRepository` y `reservasRepository` deben usar `pool.query` (no `pool.connect`), para que `jest.mock('../src/config/db', () => ({ query: jest.fn() }))` funcione en CI sin PostgreSQL.
   - `authController` debe leer `process.env.JWT_SECRET` **dentro de la función del handler** (al momento de la petición), nunca como constante al cargar el módulo.
   - En `POST /api/reservas`, la **primera** consulta a PostgreSQL debe ser la del horario del día (`horarios`), antes de consultar cupos en `reservas` (requisito de `PA-06`).
4. **Seguridad y Express:**
   - `CORS_ORIGIN` soporta múltiples orígenes separados por coma (`process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : '*'`).
   - Contraseñas cifradas con `bcrypt` (coste 10) y jamás incluidas en respuestas JSON.
   - En Express 5 los errores `async` pasan automáticamente a `errorHandler`; si se usa Express 4, envolver cada controlador en `try/catch` llamando `next(err)`.

---

## 5. Verificación (Definition of Done)

```bash
cd backend
npm test
```

1. `npm test` debe terminar en verde con **6 pruebas pasando**: `PA-01`, `PA-02`, `PA-03` (unitarias) y `PA-04`, `PA-05`, `PA-06` (integración) **sin requerir PostgreSQL levantado**.
2. Con PostgreSQL arriba, `GET http://localhost:3000/api/salud` responde `200` con `{"ok":true}` y `GET http://localhost:3000/api-docs` renderiza Swagger UI.
3. Todas las respuestas de error cumplen `{ "error": "...", "mensaje": "..." }` con el código HTTP exacto (`400`, `401`, `403`, `404`, `500`).
4. `docker build ./backend` compila sin errores usando `node:22-alpine` y `npm ci --omit=dev`.

---

## 6. Reglas Git para esta carpeta

- **Ramas por módulo (Subagente A):** `feat/backend-base`, `feat/productos-crud`, `feat/pedidos`, `feat/horarios-menu`, `feat/swagger`, `feat/pruebas-unitarias`.
- **Ramas por módulo (Subagente B):** `feat/auth-middlewares` (prioridad máxima), `feat/auth`, `feat/reservas`, `feat/docker`, `feat/pruebas-integracion`.
- **Commits:** Prefijos `feat:`, `fix:`, `test:`, `chore:`. Todo PR lleva `Closes #<issue>`.
