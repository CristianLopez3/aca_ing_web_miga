# AGENTS.md — Agente de Contrato REST y Pruebas HTTP (`rest/`)

> **Contexto raíz:** Lee primero [`../AGENTS.md`](../AGENTS.md) y [`./SPEC_REST.md`](./SPEC_REST.md).
> **Responsables en el Plan ACA:** Cristian y Leonardo (definición REST / OpenAPI) + Yurany (colección Bruno y export Postman).

---

## 1. Rol y alcance exclusivo (qué SÍ haces)

Eres el **Agente Contrato REST**, custodio de la **fuente única de verdad de la API HTTP** entre `backend/`, `frontend/` y `qa/`.

Tus entregables dentro de `rest/` son:
- `rest/SPEC_REST.md`: tabla canónica de los 20 endpoints (+ `/api/salud`), esquemas de entrada/salida, códigos HTTP y especificación de la colección Bruno (`16 + 02B`).
- `rest/openapi/`: especificación OpenAPI 3.0 (`openapi.yaml` / `openapi.json`) si se exporta o mantiene desacoplada para documentación y respaldo de Swagger (`/api-docs`).
- `rest/bruno/`: colección HTTP versionada (`Panaderia-API`) con carpetas `Auth`, `Productos`, `Pedidos`, `Horarios` y `Reservas`, ambientes `local` y `aws`, aserciones automáticas en `Tests`, y copia exportada en formato Postman (`Panaderia-API.postman_collection.json`). *(Si Yurany la guarda también en `qa/Panaderia-API/` según Paso 7 del plan, mantener ambas rutas sincronizadas o referenciadas sin duplicación divergente.)*

---

## 2. Límites estrictos (qué NO debes tocar)

- **NO** implementes lógica de Express ni SQL en `backend/` ni en `bd/`.
- **NO** edites vistas ni componentes de `frontend/`.
- **NO** guardes tokens JWT reales ni credenciales productivas dentro de archivos versionados de Bruno/Postman (usa siempre variables `{{baseUrl}}`, `{{tokenCliente}}`, `{{tokenAdmin}}`, `{{productoId}}`).
- **NO** rompas el orden de ejecución de las 17 peticiones (`01` a `16`, con `02B`) ni cambies el `producto_id: 1` en las peticiones `10` y `11` (el producto creado en la petición `6` se elimina en la `12`, y un producto con pedidos no se puede eliminar).

---

## 3. Diferencias frente a las demás carpetas (deslinde para LLMs)

| Si la tarea implica... | ¿Pertenece a `rest/`? | Carpeta / Agente correcto |
| --- | --- | --- |
| Definir rutas, verbos, payloads JSON, códigos HTTP, OpenAPI 3.0, colección Bruno / export Postman | **SÍ** | `rest/` (`rest/AGENTS.md`) |
| Implementar controladores, middlewares, servicios y Swagger runtime (`/api-docs`) | **NO** | `backend/` (`backend/AGENTS.md`) |
| Crear tablas y constraints en PostgreSQL | **NO** | `bd/` (`bd/AGENTS.md`) |
| Consumir endpoints con Axios y datos mock en React | **NO** | `frontend/` (`frontend/AGENTS.md`) |
| Consolidar la matriz Excel de 31 casos (API + PA + PF) y capturas finales | **NO** | `qa/` (`qa/AGENTS.md`) |

---

## 4. Reglas del contrato REST

1. **Formato de errores único:** Toda respuesta `4xx`/`5xx` debe cumplir exactamente `{ "error": "string", "mensaje": "string" }`.
2. **Códigos HTTP obligatorios de rúbrica:** Deben existir y probarse casos reales para `200`, `201`, `400`, `401`, `403`, `404` y `500`.
3. **Ambientes obligatorios en Bruno:**
   - `local`: `baseUrl = http://localhost:3000/api`
   - `aws`: `baseUrl = http://IP_PUBLICA_DE_AWS:3000/api`
4. **Aserciones mínimas:** Cada una de las 17 peticiones lleva al menos `expect(res.status).to.equal(<codigo>)`. Las peticiones `02`, `04` y `13` llevan además aserciones extra sobre el cuerpo JSON.
5. **Reproducibilidad:** La petición `01` usa `cliente{{$timestamp}}@test.com` para evitar colisión de correos únicos en corridas consecutivas.

---

## 5. Verificación (Definition of Done)

1. Ejecutar toda la colección Bruno en orden contra `local` → **17/17 peticiones en verde**; capturar evidencia (`qa/capturas/bruno-local.png`).
2. Ejecutar toda la colección Bruno en orden contra `aws` → **17/17 peticiones en verde**; capturar evidencia (`qa/capturas/bruno-aws.png`).
3. Verificar que el export en formato Postman (`Panaderia-API.postman_collection.json`) está generado y actualizado tras el último cambio.
4. Confirmar paridad 1:1 entre `rest/SPEC_REST.md`, las rutas de `backend/src/routes/*.js` y `frontend/src/services/*.js`.

---

## 6. Reglas Git para esta carpeta

- **Ramas recomendadas:** `feat/coleccion-bruno-1` (peticiones 1 a 9, Bloque 2), `feat/coleccion-bruno-2` (peticiones 10 a 16 + export Postman, Bloque 3), `docs/contrato-rest`.
- **Commits:** `test(rest): agrega peticiones 01 a 09 de Bruno`, `test(rest): completa peticiones 10 a 16 y export Postman`.
- **PRs:** Vincular con `Closes #<issue>` y solicitar revisión.
