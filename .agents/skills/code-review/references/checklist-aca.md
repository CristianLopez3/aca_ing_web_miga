# Checklist de Code Review — Miga Madre Panadería (Plan ACA)

Referencia normativa basada en [Plan_ACA_Ingenieria_Web_Equipo_Detallado.md](../../../../Plan_ACA_Ingenieria_Web_Equipo_Detallado.md) y [AGENTS.md](../../../../AGENTS.md).

---

## 1. Reglas de Git, PRs y Cuotas del Equipo

- **Rama protegida (bloqueante):** Nadie hace commit, push ni merge directo a `main`. Todo cambio entra por Pull Request.
- **Prefijos de rama (`feat/`, `fix/`, `docs/`, `ci/`, `deploy/`):** **Regla obligatoria para agentes IA** (ver `AGENTS.md`); para humanos es una recomendación que emite `WARNING` no bloqueante en hooks y PR gate.
- **Prefijos de commit (`feat:`, `fix:`, `docs:`, `test:`, `ci:`, `chore:`):** **Regla obligatoria para agentes IA**; para humanos es una recomendación (`WARNING` no bloqueante) siempre que el mensaje no esté vacío.
- **Vínculo a issue en el PR (opcional):** se recomienda incluir `Closes #<número>` (o `Fixes #N` / `Resolves #N`) cuando el cambio corresponda a un issue del tablero; si no está presente, `pr-review-gate.yml` emite solo un `WARN` no bloqueante.
- **Aprobación obligatoria:** mínimo **1 `Approve`** de otro integrante antes de hacer merge (meta de revisión: **< 10 minutos**; PRs pequeños cada **45–60 minutos**).
- **Cuota mínima por integrante (10% trabajo colaborativo):**
  - Mínimo **8 commits** con su propia cuenta (`user.name` + `user.email` asociado a GitHub).
  - Mínimo **2 Pull Requests propios**.
  - Mínimo **3 Pull Requests revisados** de compañeros.

### Mapa de integrantes, responsabilidades y revisión sugerida

| Integrante | Rol principal | Ramas típicas | Revisor sugerido |
| --- | --- | --- | --- |
| **Yurany** | Documentación, QA básico, Bruno, Matriz, PDF, Video | `docs/readme`, `feat/coleccion-bruno-1`, `feat/coleccion-bruno-2`, `docs/matriz-qa`, `docs/informe` | Cristian / Leonardo |
| **Caren** | Frontend (React + Vite + Tailwind, 7 vistas + PF-01..08) | `feat/frontend-base`, `feat/vistas-menu`, `feat/pedidos-ui`, `feat/reservas-ui`, `feat/admin-ui` | Cristian / Yurany |
| **Cristian** | BD (MER, `schema.sql`, `seed.sql`), Backend Core, Swagger, PA-01..03 | `feat/bd-schema`, `feat/productos`, `feat/pedidos`, `feat/horarios`, `feat/swagger-tests` | Leonardo / Caren |
| **Leonardo** | Auth/JWT, Reservas, Docker, CI/CD, AWS EC2/SSM, PA-04..06 | `feat/auth-middlewares`, `feat/auth`, `feat/reservas`, `feat/docker`, `ci/github-actions`, `deploy/aws`, `feat/pruebas-integracion`, `docs/arquitectura` | Cristian / Yurany |

---

## 2. Seguridad y Archivos Prohibidos

Bloquear (`Request changes`) de inmediato si aparece cualquiera de estos elementos:
- Archivos `.env`, `.env.local`, `backend/.env`, `frontend/.env` (solo se permiten `.env.example`).
- Llaves privadas `*.pem` (ej. `panaderia-key.pem`) o `*.key`.
- Carpeta `node_modules/` versionada.
- Claves reales de AWS (`AKIA...`, `AWS_SECRET_ACCESS_KEY`), `JWT_SECRET` real en código fuente o contraseñas reales en capturas (`docs/aws/`, `qa/capturas/`).
- Registro de usuarios (`POST /api/auth/register`) que lea `req.body.rol` en lugar de fijar `rol = 'cliente'`.
- Login que distinga en el mensaje si el correo existe o no (debe responder `401` genérico: `"Correo o contraseña incorrectos"`).

---

## 3. Contrato Técnico Inmutable (API & Datos)

### Acuerdos transversales
1. **Errores:** Siempre JSON `{ "error": "texto corto", "mensaje": "explicación para el usuario" }`. Sin stack traces ni `res.status(500)` manuales fuera de `errorHandler`.
2. **Auth:** Encabezado `Authorization: Bearer <token>`. Sin token o token inválido/expirado → `401`. Token válido sin rol requerido → `403`.
3. **Listas vs Menú:**
   - `GET /api/productos`, `/api/pedidos`, `/api/horarios`, `/api/reservas` → **arreglo JSON**.
   - `GET /api/menu` → **objeto agrupado por categoría** (`{ "Panes": [...], "Bebidas": [...] }`), solo `disponible = true`.
4. **Nombres de campos exactos:** `id`, `nombre`, `correo`, `contrasena`, `rol`, `descripcion`, `precio`, `stock`, `categoria`, `imagen_url`, `disponible`, `usuario_id`, `fecha`, `estado`, `total`, `pedido_id`, `producto_id`, `cantidad`, `precio_unitario`, `dia_semana`, `hora_apertura`, `hora_cierre`, `cupo_por_franja`, `activo`, `hora`, `num_personas`, `notas`.
5. **Pedidos (`POST /api/pedidos`):** Recibe `{ "items": [{ "producto_id": 1, "cantidad": 2 }] }`. Precios y `total` calculados **en el backend** dentro de transacción (`BEGIN`/`FOR UPDATE`/`COMMIT`/`ROLLBACK`).
6. **Reservas:**
   - `POST /api/reservas` recibe `{ "fecha": "AAAA-MM-DD", "hora": "HH:MM", "num_personas": 2, "notas": "" }`.
   - `GET /api/reservas/disponibilidad?fecha=AAAA-MM-DD` devuelve `[{ "hora": "08:00", "cupos_libres": 12 }]` en franjas de 1 hora (`hora_apertura` ≤ franja < `hora_cierre`).
   - `dia_semana`: `0 = domingo` .. `6 = sábado`. Fecha de hoy en zona horaria `America/Bogota` (no UTC crudo).
   - En `POST /api/reservas`, la consulta del horario del día debe ser la **primera** consulta SQL (requerido por `PA-06`).
7. **Estados y borrado lógico:**
   - Pedidos: `pendiente` | `preparando` | `entregado` | `cancelado`.
   - Reservas: `pendiente` | `confirmada` | `cancelada` (rechazar = `cancelada`).
   - `DELETE` en `/api/pedidos/:id` y `/api/reservas/:id` cambia el estado a `cancelado`/`cancelada` (no borra la fila; cancelar pedido devuelve el stock en transacción).
8. **Datos seed obligatorios:**
   - `admin@panaderia.com` / `Admin12345` (`rol = 'admin'`)
   - `cliente@panaderia.com` / `Cliente12345` (`rol = 'cliente'`)
   - Producto `id = 1` con `stock >= 50`
   - Los 7 días (`0..6`) precargados en `horarios`

### Endpoints oficiales (20)

| Método | Ruta | Acceso | Códigos esperados |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Público | `201`, `400` |
| `POST` | `/api/auth/login` | Público | `200`, `400`, `401` |
| `GET` | `/api/productos` | Público | `200` |
| `GET` | `/api/productos/:id` | Público | `200`, `404` |
| `POST` | `/api/productos` | Admin | `201`, `400`, `401`, `403` |
| `PUT` | `/api/productos/:id` | Admin | `200`, `400`, `401`, `403`, `404` |
| `DELETE` | `/api/productos/:id` | Admin | `200`, `401`, `403`, `404` |
| `POST` | `/api/pedidos` | Cliente | `201`, `400`, `401` |
| `GET` | `/api/pedidos` | Cliente / Admin | `200`, `401` |
| `GET` | `/api/pedidos/:id` | Cliente / Admin | `200`, `401`, `403`, `404` |
| `PATCH` | `/api/pedidos/:id/estado` | Admin | `200`, `400`, `401`, `403`, `404` |
| `DELETE` | `/api/pedidos/:id` | Cliente / Admin | `200`, `401`, `404` |
| `GET` | `/api/menu` | Público | `200` |
| `GET` | `/api/horarios` | Público | `200` |
| `PUT` | `/api/horarios/:id` | Admin | `200`, `400`, `401`, `403`, `404` |
| `GET` | `/api/reservas/disponibilidad` | Público | `200`, `400` |
| `POST` | `/api/reservas` | Cliente | `201`, `400`, `401` |
| `GET` | `/api/reservas` | Cliente / Admin | `200`, `401` |
| `PATCH` | `/api/reservas/:id/estado` | Admin | `200`, `400`, `401`, `403`, `404` |
| `DELETE` | `/api/reservas/:id` | Cliente / Admin | `200`, `401`, `404` |

---

## 4. Checklist específica por carpeta

- **`bd/`:** 6 tablas (`usuarios`, `productos`, `pedidos`, `detalle_pedido`, `horarios`, `reservas`), FKs con integridad referencial, `seed.sql` idempotente o limpio con los datos de demo obligatorios.
- **`backend/`:** Capas (`routes → controllers → services → repositories`), `pool.query` en `usuariosRepository`, `JWT_SECRET` leído en runtime, `app.js` con una única línea añadida por módulo, `npm test` (`PA-01..06`) en verde.
- **`frontend/`:** Consume `VITE_API_URL` (no URLs hardcodeadas en producción), validaciones cliente (`PF-01..05`), responsividad `375 / 768 / 1280` px (`PF-06`), bloqueo de panel admin para cliente (`PF-07`), `npm run build` sin errores.
- **`qa/` & `rest/`:** Colección Bruno con 16+1 peticiones (`01..16` + `02B`) y aserciones automáticas, export Postman `qa/Panaderia-API.postman_collection.json`, matriz de 31 casos (`API-01..16 + 02B`, `PA-01..06`, `PF-01..08`).
- **`.github/` & Docker:** `docker-compose.yml` monta `./bd/schema.sql` y `./bd/seed.sql` en `/docker-entrypoint-initdb.d/`; puerto DB `5432` no expuesto públicamente en EC2; workflows usan `secrets.*` sin credenciales quemadas.

---

## 5. Plantillas de veredicto para GitHub

### `Approve`
```markdown
**Code Review — Approve**
- Rama y commits cumplen convenciones del Plan ACA y vinculan issue (`Closes #...`).
- Sin archivos prohibidos (`.env`, `.pem`, `.key`, `node_modules`) ni secretos expuestos.
- Cumple contrato técnico, capas y validaciones verificadas.

Revisado, todo bien. Listo para merge.
```

### `Request changes`
```markdown
**Code Review — Request changes**
Se encontraron puntos bloqueantes antes de hacer merge a `main`:

1. **[Archivo / Línea]:** <descripción clara del problema y regla incumplida>
   - **Acción requerida:** <qué corregir exactamente>

Cuando subas los cambios a esta misma rama, vuelve a solicitar revisión.
```
