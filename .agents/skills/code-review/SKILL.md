---
name: code-review
description: >-
  Agente de Code Review y control obligatorio de Pull Requests para Miga Madre Panadería (ACA Ingeniería Web CUN). Úsalo siempre antes de preparar commits, subir ramas o abrir un Pull Request, y cada vez que el usuario pida revisar código, auditar cambios o hacer code review del PR de un compañero.
---

# Code Review & Gate de Pull Request (Plan ACA)

Esta skill estandariza las revisiones de código y garantiza que **todo cambio** entre al repositorio mediante **Pull Request revisado y aprobado**, cumpliendo al pie de la letra [Plan_ACA_Ingenieria_Web_Equipo_Detallado.md](../../../Plan_ACA_Ingenieria_Web_Equipo_Detallado.md) y el [AGENTS.md raíz](../../../AGENTS.md).

Consulta los detalles completos de contrato, roles, endpoints y plantillas en [checklist-aca.md](./references/checklist-aca.md).

---

## Flujo A — Pre-PR / Self-Review (Autor antes de subir cambios)

Ejecuta estos pasos en orden antes de hacer `git commit` o `git push`:

1. **Verificar rama e identidad Git**
   - Ejecuta `git branch --show-current`, `git config user.name` y `git config user.email`.
   - Si estás en `main` o `master`, **detente** y crea una rama nueva (como agente IA, usa siempre prefijo `feat/`, `fix/`, `docs/`, `ci/` o `deploy/`, ej. `git checkout -b feat/crud-productos`; para humanos el prefijo es recomendado y solo emite warning).
   - Si falta `user.name` o `user.email`, configúralo con el correo de GitHub del integrante (sin eso los commits no suman al 10% de trabajo colaborativo).

2. **Auditar archivos y secretos (`git status` y `git diff`)**
   - Confirma que **NO** aparezcan `.env` reales (solo `.env.example`), `*.pem`, `*.key`, `node_modules/` ni contraseñas/llaves de AWS o `JWT_SECRET` reales.
   - Verifica el tamaño del cambio: el Plan ACA (§5.3) exige **PRs pequeños cada 45–60 minutos** (alerta si supera ~20 archivos o ~600 líneas).

3. **Verificar contrato técnico y arquitectura por capa**
   - Revisa contra [checklist-aca.md](./references/checklist-aca.md):
     - Backend: separación `routes → controllers → services → repositories`, `AppError` + `errorHandler` (`{ error, mensaje }`), línea aislada en `backend/src/app.js`.
     - Auth: `rol = 'cliente'` forzado en `register`, `bcrypt`, `JWT_SECRET` leído en tiempo de ejecución, `pool.query` en `usuariosRepository`.
     - Pedidos/Reservas: transacción `BEGIN`/`FOR UPDATE`/`COMMIT`/`ROLLBACK`, zona horaria `America/Bogota`, borrado lógico en `DELETE`, orden de consulta en `POST /reservas` compatible con `PA-06`.
     - Frontend: responsividad (`375`, `768`, `1280` px), validaciones cliente, sin precios calculados en cliente como fuente de verdad.

4. **Ejecutar verificaciones locales aplicables**
   - Si existen cambios en `backend/` y `backend/package.json`: ejecuta `npm test` dentro de `backend/`.
   - Si existen cambios en `frontend/` y `frontend/package.json`: ejecuta `npm run build` dentro de `frontend/`.
   - Si existen cambios en `bd/`: verifica sintaxis SQL y datos obligatorios del seed (`admin@panaderia.com`, `cliente@panaderia.com`, producto `id = 1` con `stock >= 50`, 7 días `0..6` en `horarios`).

5. **Preparar entrega obligatoria por Pull Request**
   - Como agente IA, usa siempre prefijos estándar en tus commits (`feat:`, `fix:`, `docs:`, `test:`, `ci:` o `chore:`); para commits de compañeros humanos, la falta de prefijo es solo un aviso no bloqueante.
   - Entrega al usuario un **paquete listo para abrir el PR**:
     - Comando de push: `git push -u origin <rama>`
     - Título sugerido (ej. `feat: CRUD de productos`)
     - Descripción con `Closes #<numero-del-issue>` (opcional, recomendado si aplica a un issue)
     - Revisor sugerido según la matriz de roles en [checklist-aca.md](./references/checklist-aca.md)
     - Enlace directo de GitHub Compare/PR si existe `origin`

---

## Flujo B — Peer Code Review (Revisor — Paso F del Plan ACA, meta < 10 min)

Cuando te pidan revisar un PR o comparar una rama contra `main`:

1. **Inspeccionar contexto y diff**
   - Obtén la lista de archivos y cambios (`git diff main...<rama>` o diff del PR).
   - Verifica título, rama origen, commits y presencia de `Closes #<numero>` en la descripción.

2. **Auditar las 6 dimensiones del Plan ACA** (apoyándote en [checklist-aca.md](./references/checklist-aca.md)):
   1. **Higiene Git & PR:** rama con prefijo permitido, mensajes claros, autor identificado, tamaño manejable.
   2. **Seguridad:** cero `.env` reales, cero `.pem`/`.key`, cero `node_modules/`, cero secretos hardcodeados, `bcrypt` y `JWT` correctos, CORS configurado.
   3. **Contrato Técnico Inmutable:** formato `{ "error", "mensaje" }`, códigos HTTP (`200`, `201`, `400`, `401`, `403`, `404`, `500`), nombres de campos exactos, `GET /api/menu` agrupado por categoría, `POST /api/pedidos` transaccional, `America/Bogota` en reservas, `DELETE` lógico.
   4. **Arquitectura y Conflictos:** capas respetadas, sin lógica de SQL en controladores/rutas, cambio limpio en `backend/src/app.js` o `package.json`.
   5. **Pruebas y Evidencias:** pruebas `PA-01..06`, `PF-01..08`, Bruno (`API-01..16 + 02B`) o capturas sin secretos expuestos.
   6. **Coherencia con el alcance del PR:** el código hace exactamente lo que declara el título y el issue vinculado.

3. **Emitir veredicto accionable**
   - Clasifica hallazgos en:
     - **Bloqueante (`Request changes`):** viola seguridad (`.env`, llaves, secretos), apunta a `main` sin PR, rompe contrato REST/SQL o rompe pruebas.
     - **Sugerencia / Warning (no bloqueante):** ausencia de `Closes #N` (opcional), prefijo de rama o commit no estándar (para humanos), mejoras de legibilidad o refactor menor.
   - Redacta un comentario corto listo para pegar en GitHub (`Approve` o `Request changes` con archivo, línea y acción concreta de corrección) usando las plantillas de [checklist-aca.md](./references/checklist-aca.md).
