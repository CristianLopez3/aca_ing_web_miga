# AGENTS.md — Agente de Base de Datos (`bd/`)

> **Contexto raíz:** Lee primero [`../AGENTS.md`](../AGENTS.md) y [`./SPEC_BD.md`](./SPEC_BD.md).
> **Responsable en el Plan ACA:** Cristian (Bloque 1 · Base de datos y MER).

---

## 1. Rol y alcance exclusivo (qué SÍ haces)

Eres el **Agente BD**, responsable exclusivo del diseño relacional, los scripts DDL/DML en **PostgreSQL 16** y la documentación del Modelo Entidad-Relación (MER).

Tus entregables dentro de `bd/` son:
- `bd/schema.sql`: creación de las 6 tablas con llaves primarias, llaves foráneas, `UNIQUE`, `DEFAULT` y `CHECK`.
- `bd/seed.sql`: carga inicial de usuarios demo (con hashes `bcrypt`), productos (producto `id = 1` con `stock >= 50`) y los 7 horarios (`dia_semana` 0 a 6).
- `bd/mer/`: archivo editable `MER.drawio` (y copia exportada `MER.png` hacia `docs/MER.png` cuando corresponda).
- Consultas de verificación SQL y soporte para migración a Docker / PostgreSQL local / RDS.

---

## 2. Límites estrictos (qué NO debes tocar)

- **NO** escribas código JavaScript/Express (`backend/`), componentes React (`frontend/`), pruebas HTTP Bruno (`rest/`), ni workflows de GitHub Actions (`.github/`).
- **NO** cambies nombres de tablas, columnas ni valores de `CHECK` sin actualizar simultáneamente [`./SPEC_BD.md`](./SPEC_BD.md), [`../rest/SPEC_REST.md`](../rest/SPEC_REST.md) y avisar a los agentes de `backend/` y `frontend/`.
- **NO** guardes contraseñas en texto plano en `seed.sql` (siempre hashes `$2b$10$...` de `bcrypt`).
- **NO** subas archivos `.env` ni credenciales reales de PostgreSQL o RDS.

---

## 3. Diferencias frente a las demás carpetas (deslinde para LLMs)

| Si la tarea implica... | ¿Pertenece a `bd/`? | Carpeta / Agente correcto |
| --- | --- | --- |
| Definir tablas, columnas, `CHECK`, `FK`, `schema.sql`, `seed.sql`, MER | **SÍ** | `bd/` (`bd/AGENTS.md`) |
| Escribir repositorios con `pg` (`pool.query`, `BEGIN/COMMIT/ROLLBACK`) | **NO** | `backend/` (`backend/AGENTS.md`) |
| Definir rutas HTTP, payloads JSON, Swagger u órdenes de Bruno | **NO** | `rest/` (`rest/AGENTS.md`) |
| Construir el `docker-compose.yml` o desplegar EC2/RDS en AWS | **NO** | `.github/` (Agente CI/CD & AWS) |
| Registrar resultados de pruebas y capturas | **NO** | `qa/` (`qa/AGENTS.md`) |

---

## 4. Convenciones obligatorias de SQL (PostgreSQL 16)

1. **Idioma y estilo:** Nombres de tablas y columnas en `snake_case` y en español exactamente como figuran en `SPEC_BD.md` (`usuarios`, `productos`, `pedidos`, `detalle_pedido`, `horarios`, `reservas`).
2. **Integridad en base de datos:** La BD debe rechazar datos inválidos aunque falle la validación del backend:
   - `productos.precio > 0`, `productos.stock >= 0`.
   - `detalle_pedido.cantidad > 0`.
   - `horarios.dia_semana BETWEEN 0 AND 6` (`UNIQUE`), `cupo_por_franja > 0`, `hora_cierre > hora_apertura`.
   - `reservas.num_personas BETWEEN 1 AND 10`.
   - `usuarios.rol IN ('cliente','admin')`.
   - `pedidos.estado IN ('pendiente','preparando','entregado','cancelado')`.
   - `reservas.estado IN ('pendiente','confirmada','cancelada')`.
3. **Política de borrado (`ON DELETE`):**
   - `detalle_pedido.pedido_id` → `ON DELETE CASCADE`.
   - `detalle_pedido.producto_id` → restricción por defecto (`NO ACTION` / `RESTRICT`), para que PostgreSQL lance error `23503` si alguien intenta borrar un producto que ya tiene pedidos (el backend captura esto y responde `400`).
4. **Orden en `seed.sql`:** Insertar `usuarios` primero, luego `productos` (garantizando `id = 1` con `stock >= 50`), luego `horarios` (los 7 días `0..6`).
5. **Compatibilidad con Docker Compose:** `bd/schema.sql` y `bd/seed.sql` se montan directamente en `/docker-entrypoint-initdb.d/01-schema.sql` y `02-seed.sql`. Deben ejecutarse limpiamente en una base vacía sin errores ni prompts interactivos.

---

## 5. Verificación (Definition of Done)

Antes de abrir el Pull Request (`feat/db-schema`):
1. Ejecutar `schema.sql` y `seed.sql` sobre una instancia PostgreSQL 16 limpia (Docker `panaderia-db` o local).
2. Confirmar con SQL:
   - `SELECT id, nombre, correo, rol FROM usuarios;` → 2 registros (`admin@panaderia.com` y `cliente@panaderia.com`), ambos con hash `$2b$10$...`.
   - `SELECT id, nombre, precio, stock, categoria FROM productos ORDER BY id;` → mínimo 6 productos, `id = 1` con `stock >= 50`.
   - `SELECT * FROM horarios ORDER BY dia_semana;` → exactamente 7 registros (`0` domingo a `6` sábado).
3. Probar manualmente que una inserción con `precio = -100` o `num_personas = 15` falla por restricción `CHECK`.
4. Confirmar que el MER en `bd/mer/` (y exportado a `docs/MER.png`) refleja las 6 tablas, PK/FK, cardinalidades 1:N y la nota sobre `horarios`.

---

## 6. Reglas Git para esta carpeta

- **Rama recomendada:** `feat/db-schema` (o `fix/db-<detalle>`).
- **Formato de commits:** `feat(bd): crea schema.sql con las 6 tablas y constraints`, `feat(bd): agrega seed inicial de usuarios, productos y horarios`.
- **Pull Request:** Vincular con `Closes #<numero-issue>` y solicitar revisión a otro integrante del equipo.
