# AGENTS.md — Orquestador Global del Proyecto (Miga Madre Panadería · ACA Ingeniería Web CUN)

Este archivo es la **guía raíz para cualquier agente LLM o desarrollador** que trabaje en este repositorio. Toda decisión técnica, contrato y entregable se basa estrictamente en [Plan_ACA_Ingenieria_Web_Equipo_Detallado.md](./Plan_ACA_Ingenieria_Web_Equipo_Detallado.md) y en la identidad visual de [index.html](./index.html).

---

## 1. Visión del proyecto

- **Nombre de referencia:** **Miga Madre Panadería** (panadería de masa madre y café en línea).
- **Asignatura / Docente:** Ingeniería Web (ACA — CUN) · Pedro Daniel Ospina Arias.
- **Arquitectura:** Aplicación full-stack desacoplada:
  - **Frontend:** React + Vite + Tailwind CSS + React Router + Axios (`frontend/`).
  - **Backend API REST:** Node.js + Express + JWT + bcrypt + Swagger + Jest + Supertest (`backend/`).
  - **Base de datos:** PostgreSQL 16 (`bd/`).
  - **Contrato REST y pruebas de API:** OpenAPI/Swagger + colección Bruno/Postman (`rest/`).
  - **CI/CD y Nube:** Docker + Docker Compose + GitHub Actions + AWS Free Tier (`EC2`, `SSM`, opcional `S3`/`RDS`) (`.github/`).
  - **QA y Documentación:** Matriz de 31 casos de prueba, capturas, diagramas, informe PDF y guion de video (`qa/`, `docs/`).
- **Rúbrica de evaluación:** Frontend 20% · Backend 20% · Nube 20% · QA 15% · Video 15% · Trabajo colaborativo 10%.

---

## 2. Mapa de carpetas y división del trabajo por agentes (a nivel LLM)

Cada carpeta cuenta con su propio `AGENTS.md` que delimita su **responsabilidad exclusiva**, **qué NO debe modificar** y **cómo interactúa** con el resto del sistema. Si actúas como agente en una carpeta específica, **lee siempre este archivo raíz y el `AGENTS.md` de tu carpeta antes de editar código**.

| Carpeta | Agente LLM | Responsable humano (Plan ACA) | Spec / Guía principal | Alcance exclusivo |
| --- | --- | --- | --- | --- |
| [`bd/`](./bd/AGENTS.md) | **Agente BD** | Cristian | [`bd/SPEC_BD.md`](./bd/SPEC_BD.md) | MER (6 tablas), `schema.sql`, `seed.sql`, integridad referencial, constraints y verificación SQL en PostgreSQL |
| [`backend/`](./backend/AGENTS.md) | **Agente Backend Core** + **Agente Auth/Reservas/Docker** | Cristian (Core) y Leonardo (Auth, Reservas, Docker) | [`backend/SPEC_BACKEND.md`](./backend/SPEC_BACKEND.md) | API Express por capas (`routes → controllers → services → repositories`), errores globales, JWT/roles, reservas, Swagger runtime, Jest + Supertest, `Dockerfile` |
| [`rest/`](./rest/AGENTS.md) | **Agente Contrato REST** | Cristian + Leonardo + Yurany | [`rest/SPEC_REST.md`](./rest/SPEC_REST.md) | Contrato oficial de los 20 endpoints, códigos HTTP, esquemas JSON, spec OpenAPI (`openapi/`) y colección Bruno 16+1 (`bruno/`) + export Postman |
| [`frontend/`](./frontend/AGENTS.md) | **Agente Frontend** | Caren | [`frontend/GUIA_FRONTEND.md`](./frontend/GUIA_FRONTEND.md) | SPA React + Vite + Tailwind inspirada en `index.html` (Miga Madre), 7 vistas + detalle, modo mock, conexión Axios, validaciones cliente y `PF-01..PF-08` |
| [`qa/`](./qa/AGENTS.md) | **Agente QA & Validación** | Yurany (coordina con todos) | [`qa/AGENTS.md`](./qa/AGENTS.md) | Matriz de 31 casos (`API-01..16 + 02B`, `PA-01..06`, `PF-01..08`), capturas en `qa/capturas/` y trazabilidad de fallos |
| [`docs/`](./docs/AGENTS.md) | **Agente Documentación** | Yurany + Leonardo + Cristian | [`docs/AGENTS.md`](./docs/AGENTS.md) | `README.md`, matriz de roles, diagramas (`MER.png`, `arquitectura.png`, `componentes.png`), `costo-cero.md`, capturas AWS (`docs/aws/`), informe PDF y video |
| [`.github/`](./.github/AGENTS.md) | **Agente CI/CD & Nube AWS** | Leonardo | [`.github/AGENTS.md`](./.github/AGENTS.md) | Workflows `ci.yml` y `deploy.yml`, `docker-compose.yml` raíz, provisión AWS EC2 + Security Group + SSM + Budgets + S3 opcional |
| [`.agents/`](./.agents/skills/code-review/SKILL.md) | **Agente Code Review** | Todos (coordina Yurany) | [`.agents/skills/code-review/SKILL.md`](./.agents/skills/code-review/SKILL.md) | Skill `code-review`, hooks de Antigravity (`.agents/hooks.json`), Git hooks nativos (`.githooks/`), plantilla de PR y gate automático (`pr-review-gate.yml`) |

> **Nota de alineación sobre `bd/`:** En el documento base del plan, los scripts SQL aparecen inicialmente mencionados bajo `backend/db/`. En esta estructura multi-agente viven en la carpeta raíz `bd/` (`bd/schema.sql` y `bd/seed.sql`) para separar limpiamente el **Agente BD** del **Agente Backend**. Por ello, `docker-compose.yml` debe montar `./bd/schema.sql` y `./bd/seed.sql` en `/docker-entrypoint-initdb.d/`.

---

## 3. Contrato técnico inmutable (Acuerdos entre los 4)

Ningún agente puede romper estos acuerdos sin actualizar primero [`rest/SPEC_REST.md`](./rest/SPEC_REST.md) y notificar al resto del equipo:

1. **Formato único de errores:** Todo error HTTP devuelve JSON `{ "error": "texto corto", "mensaje": "explicación para el usuario" }`. Nunca devolver stack traces ni `res.status(500)` manuales fuera del `errorHandler`.
2. **Autenticación y roles:**
   - Encabezado: `Authorization: Bearer <token>`.
   - Sin token o token inválido/expirado → `401`. Token válido sin rol requerido → `403`.
   - `POST /api/auth/login` → `200` con `{ "token": "...", "usuario": { "id", "nombre", "correo", "rol" } }`.
   - `POST /api/auth/register` → recibe `{ nombre, correo, contrasena }` (mínimo 8 caracteres). El `rol` es **siempre `'cliente'`** (ignorar cualquier rol enviado en el body). Correo duplicado → `400`.
3. **Listas y menú:**
   - `GET /api/productos`, `/api/pedidos`, `/api/horarios`, `/api/reservas` devuelven un **arreglo JSON**.
   - `GET /api/menu` devuelve un **objeto agrupado por categoría**, ej.: `{ "Panes": [...], "Bebidas": [...] }` (solo productos con `disponible = true`).
4. **Nombres de campos (exactos en SQL, API y Frontend):** `id`, `nombre`, `correo`, `contrasena`, `rol`, `descripcion`, `precio`, `stock`, `categoria`, `imagen_url`, `disponible`, `usuario_id`, `fecha`, `estado`, `total`, `pedido_id`, `producto_id`, `cantidad`, `precio_unitario`, `dia_semana`, `hora_apertura`, `hora_cierre`, `cupo_por_franja`, `activo`, `hora`, `num_personas`, `notas`.
5. **Pedidos:** `POST /api/pedidos` recibe `{ "items": [{ "producto_id": 1, "cantidad": 2 }] }`. **El total y los precios salen siempre de PostgreSQL dentro de una transacción (`BEGIN`/`FOR UPDATE`/`COMMIT`/`ROLLBACK`)**, nunca del cliente.
6. **Reservas y zona horaria (Colombia — `America/Bogota`):**
   - `POST /api/reservas` recibe `{ "fecha": "AAAA-MM-DD", "hora": "HH:MM", "num_personas": 2, "notas": "" }`.
   - `GET /api/reservas/disponibilidad?fecha=AAAA-MM-DD` devuelve `[{ "hora": "08:00", "cupos_libres": 12 }]` con franjas exactas de 1 hora desde `hora_apertura` hasta antes de `hora_cierre`.
   - `cupo_por_franja` es el máximo de **personas** por franja de 1 hora (descontando suma de `num_personas` de reservas con `estado <> 'cancelada'`).
   - `dia_semana`: `0 = domingo`, `1 = lunes`, ..., `6 = sábado`.
   - Fecha de hoy siempre calculada en zona horaria `America/Bogota` (nunca UTC crudo).
7. **Estados y borrado lógico:**
   - Pedidos: `pendiente` | `preparando` | `entregado` | `cancelado`.
   - Reservas: `pendiente` | `confirmada` | `cancelada` (rechazar = `cancelada`).
   - `DELETE` en `/api/pedidos/:id` y `/api/reservas/:id` **no borra la fila**: cambia el estado a `cancelado`/`cancelada` (y cancelar pedido devuelve el stock en transacción).
8. **Puertos y datos de demostración obligatorios:**
   - Backend: puerto `3000` (`http://localhost:3000/api`). Frontend Vite: puerto `5173`.
   - Admin seed: `admin@panaderia.com` / `Admin12345` (`rol = 'admin'`).
   - Cliente seed: `cliente@panaderia.com` / `Cliente12345` (`rol = 'cliente'`).
   - El producto con `id = 1` **debe tener `stock >= 50`** (lo usan las peticiones Bruno 10 y 11).
   - Los 7 días (`dia_semana` `0..6`) deben existir precargados en `horarios`.

---

## 4. Orden de ejecución y dependencias entre agentes

```text
Bloque 1 (0:00 - 1:30) — Paralelo desde el minuto 0:
  [Agente BD]        -> bd/schema.sql, bd/seed.sql, MER
  [Agente Backend]   -> backend base (Express, db.js, AppError, errorHandler, app.js)
  [Agente Auth/Ops]  -> cuenta AWS + Budgets + backend/src/middlewares/auth.js (ENTREGA CRÍTICA hora 1:30)
  [Agente Frontend]  -> Vite + Tailwind + rutas + navbar + mock.js + vistas 1..3
  [Agente REST/QA]   -> rest/SPEC_REST.md + estructura colección Bruno + docs base

Bloque 2 (1:30 - 4:00) — Integración core:
  [Agente Backend]   -> CRUD productos (con middlewares de Auth), pedidos, menú, horarios
  [Agente Auth/Ops]  -> POST /auth/register, POST /auth/login, módulo reservas, Dockerfile
  [Agente Frontend]  -> conexión Axios real (VITE_USE_MOCK=false) + vista pedidos
  [Agente REST/QA]   -> colección Bruno peticiones 1..9 contra backend local

Bloque 3 (4:00 - 7:30) — Pruebas, CI/CD y AWS:
  [Agente Backend]   -> Swagger /api-docs + pruebas unitarias PA-01..PA-03
  [Agente Auth/Ops]  -> pruebas integración PA-04..PA-06 + ci.yml + deploy AWS EC2 + deploy.yml
  [Agente Frontend]  -> vistas reservas, horarios, admin + pruebas PF-01..PF-08 (PF-08 contra AWS)
  [Agente REST/QA]   -> Bruno peticiones 10..16 contra AWS + export Postman + matriz 31 casos

Bloque 4 (7:30 - 10:00) — Cierre (7:30 congelamiento de código):
  [Todos]            -> capturas, informe PDF con enlaces activos, video <= 5 min en YouTube, verificación final
```

---

## 5. Reglas transversales de Git, seguridad y calidad

- **Rama protegida (`main`):** **BLOQUEANTE** — nunca hacer commit, push ni merge directo a `main`. Todo cambio entra por Pull Request.
- **Convención de ramas y commits (Regla obligatoria para la IA · Aviso no bloqueante para humanos):**
  - **Para cualquier agente IA (LLM) en este repositorio (regla general obligatoria):** crea siempre ramas en minúsculas con prefijo `feat/`, `fix/`, `docs/`, `ci/` o `deploy/` (ej. `feat/crud-productos`) y escribe siempre commits/títulos de PR con prefijo `feat:`, `fix:`, `docs:`, `test:`, `ci:` o `chore:` (con scope opcional, ej. `feat(backend): ...`).
  - **Para desarrolladores humanos (hooks y CI):** si una rama o commit no sigue estos prefijos, `.githooks/` y `.github/workflows/pr-review-gate.yml` emiten solo un **`WARNING` no bloqueante** (nunca bloquean el commit, el push ni el PR por nomenclatura).
  - Meta de participación por integrante: mínimo 8 commits, 2 PR propios y 3 revisiones.
- **PRs:** Usar la plantilla `.github/PULL_REQUEST_TEMPLATE.md`, vincular issue con `Closes #<issue>` cuando aplique (opcional en el gate, emite `WARN` no bloqueante si falta), pasar los checks bloqueantes de `pr-review-gate.yml` y esperar mínimo 1 aprobación (`Approve`).
- **Hooks locales:** El repositorio incluye guardas en `.githooks/` y `.agents/hooks/` (`commit-msg`, `pre-commit`, `pre-push`) que bloquean commits/push en `main`, `.env` reales y secretos, y emiten `WARNING` no bloqueante si falta un prefijo recomendado en rama o commit.
- **Control automático de PR y Code Review:** Ejecutar una sola vez `node .githooks/install.mjs` tras clonar para activar los hooks locales (`.githooks/`). Además, `.agents/hooks.json` bloquea commits/push/merge directos a `main` en Antigravity, `.github/PULL_REQUEST_TEMPLATE.md` estandariza la descripción y `.github/workflows/pr-review-gate.yml` valida cada PR hacia `main`. Usar la skill `code-review` antes de subir cambios o al revisar el PR de un compañero.
- **Archivos prohibidos en Git:** `.env`, `node_modules/`, `*.pem`, `*.key`, claves de AWS o `JWT_SECRET` reales. Solo subir `.env.example`.
- **Resolución de conflictos en `backend/src/app.js`:** Cada módulo agrega únicamente su propia línea `app.use('/api/<recurso>', require('./routes/<recurso>'));` en la zona reservada.
- **Prioridad si el tiempo aprieta (orden de recorte permitido):** (1) Edición de horarios desde panel admin, (2) Filtro/búsqueda en menú, (3) Swagger completo (respaldado por `rest/SPEC_REST.md`), (4) Frontend en S3. **Nunca recortar:** despliegue en AWS, colección Bruno, 6 pruebas automatizadas, matriz QA, video y PDF.
