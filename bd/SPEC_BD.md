# SPEC_BD — Especificación Técnica de Base de Datos (PostgreSQL 16)

> **Fuente oficial:** [`../Plan_ACA_Ingenieria_Web_Equipo_Detallado.md`](../Plan_ACA_Ingenieria_Web_Equipo_Detallado.md) (Secciones 6.1, Acuerdos técnicos y Cristian Pasos 1–3).
> **Agente responsable:** Agente BD ([`./AGENTS.md`](./AGENTS.md)).
> **Motor:** PostgreSQL 16 · **Nombre de la base de datos:** `panaderia`.

---

## 1. Objetivo y alcance

Diseñar e implementar el esquema relacional de **Miga Madre Panadería** que soporta:
- Gestión de usuarios y roles (`cliente`, `admin`) con contraseñas cifradas (`bcrypt`).
- Catálogo y menú de productos con control de stock y disponibilidad.
- Pedidos y su detalle (`pedidos` + `detalle_pedido`) con integridad transaccional.
- Horarios semanales de atención (`horarios`) y reservas por franja de 1 hora con control de cupo por personas (`reservas`).

Cumple directamente con los requerimientos **RF-01 a RF-09** y **RNF-02, RNF-07** del plan ACA.

---

## 2. Modelo Entidad-Relación (MER)

```text
+------------------+           +-------------------------+
|    usuarios      |           |        reservas         |
+------------------+           +-------------------------+
| PK id            | 1       N | PK id                   |
|    nombre        |-----------| FK usuario_id           |
| UQ correo        |           |    fecha (DATE)         |
|    contrasena    |           |    hora (TIME)          |
|    rol           |           |    num_personas (1..10) |
+------------------+           |    estado               |
        | 1                    |    notas                |
        |                      +-------------------------+
        | N
+------------------+           +-------------------------+
|     pedidos      |           |        horarios         |
+------------------+           +-------------------------+
| PK id            |           | PK id                   |
| FK usuario_id    |           | UQ dia_semana (0..6)    |
|    fecha         |           |    hora_apertura (TIME) |
|    estado        |           |    hora_cierre (TIME)   |
|    total         |           |    cupo_por_franja (>0) |
+------------------+           |    activo (BOOLEAN)     |
        | 1                    +-------------------------+
        |                      * Sin FK directa: se consulta por
        | N                      dia_semana para validar reservas.
+------------------+
|  detalle_pedido  |           +-------------------------+
+------------------+           |        productos        |
| PK id            |           +-------------------------+
| FK pedido_id     | N       1 | PK id                   |
| FK producto_id   |-----------|    nombre               |
|    cantidad (>0) |           |    descripcion          |
|    precio_unit.  |           |    precio (>0)          |
+------------------+           |    stock (>=0)          |
                               |    categoria            |
                               |    imagen_url           |
                               |    disponible (BOOLEAN) |
                               +-------------------------+
```

### Relaciones (notación pie de gallo en `draw.io`)
1. `usuarios` **1 : N** `pedidos` (`pedidos.usuario_id → usuarios.id`).
2. `pedidos` **1 : N** `detalle_pedido` (`detalle_pedido.pedido_id → pedidos.id`, `ON DELETE CASCADE`).
3. `productos` **1 : N** `detalle_pedido` (`detalle_pedido.producto_id → productos.id`, `RESTRICT` implícito).
4. `usuarios` **1 : N** `reservas` (`reservas.usuario_id → usuarios.id`).
5. `horarios`: tabla de configuración sin llave foránea; el servicio de reservas la consulta usando `dia_semana` (`0` = domingo a `6` = sábado). Incluir esta nota aclaratoria en `docs/MER.png`.

---

## 3. Especificación DDL (`bd/schema.sql`)

El archivo `bd/schema.sql` debe contener exactamente las 6 tablas con sus tipos y restricciones:

```sql
CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  correo VARCHAR(150) NOT NULL UNIQUE,
  contrasena VARCHAR(255) NOT NULL,
  rol VARCHAR(10) NOT NULL DEFAULT 'cliente' CHECK (rol IN ('cliente','admin'))
);

CREATE TABLE productos (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  precio NUMERIC(10,2) NOT NULL CHECK (precio > 0),
  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
  categoria VARCHAR(50) NOT NULL,
  imagen_url TEXT,
  disponible BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE pedidos (
  id SERIAL PRIMARY KEY,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id),
  fecha TIMESTAMP NOT NULL DEFAULT NOW(),
  estado VARCHAR(15) NOT NULL DEFAULT 'pendiente'
    CHECK (estado IN ('pendiente','preparando','entregado','cancelado')),
  total NUMERIC(10,2) NOT NULL DEFAULT 0
);

CREATE TABLE detalle_pedido (
  id SERIAL PRIMARY KEY,
  pedido_id INTEGER NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
  producto_id INTEGER NOT NULL REFERENCES productos(id),
  cantidad INTEGER NOT NULL CHECK (cantidad > 0),
  precio_unitario NUMERIC(10,2) NOT NULL
);

CREATE TABLE horarios (
  id SERIAL PRIMARY KEY,
  dia_semana INTEGER NOT NULL UNIQUE CHECK (dia_semana BETWEEN 0 AND 6),
  hora_apertura TIME NOT NULL,
  hora_cierre TIME NOT NULL,
  cupo_por_franja INTEGER NOT NULL CHECK (cupo_por_franja > 0),
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  CHECK (hora_cierre > hora_apertura)
);

CREATE TABLE reservas (
  id SERIAL PRIMARY KEY,
  usuario_id INTEGER NOT NULL REFERENCES usuarios(id),
  fecha DATE NOT NULL,
  hora TIME NOT NULL,
  num_personas INTEGER NOT NULL CHECK (num_personas BETWEEN 1 AND 10),
  estado VARCHAR(15) NOT NULL DEFAULT 'pendiente'
    CHECK (estado IN ('pendiente','confirmada','cancelada')),
  notas TEXT
);
```

### Diccionario de reglas por tabla

| Tabla | Reglas críticas de integridad | Comportamiento esperado ante violación |
| --- | --- | --- |
| `usuarios` | `correo` único; `rol` limitado a `'cliente'` o `'admin'`. | Código PG `23505` (correo duplicado) o `23514` (`CHECK`). |
| `productos` | `precio > 0`, `stock >= 0`; `disponible` por defecto `TRUE`. | Rechaza precios negativos/cero y stock negativo; si el producto aparece en `detalle_pedido`, `DELETE` falla con código PG `23503`. |
| `pedidos` | `estado` en 4 valores fijos; `total` calculado exclusivamente en servidor. | Borrado lógico (`DELETE /api/pedidos/:id` cambia `estado = 'cancelado'`, no borra la fila). |
| `detalle_pedido` | `cantidad > 0`; `precio_unitario` congela el precio histórico del producto al comprar. | Si se elimina físicamente un pedido, caen sus detalles; si se intenta borrar un producto usado, se bloquea (`23503`). |
| `horarios` | `dia_semana` único (`0..6`, donde `0` = domingo); `hora_cierre > hora_apertura`; `cupo_por_franja > 0`. | Exactamente 7 filas precargadas; `activo = false` representa día cerrado. |
| `reservas` | `num_personas` entre `1` y `10`; `estado` en 3 valores fijos. | Borrado lógico (`DELETE /api/reservas/:id` cambia `estado = 'cancelada'`). |

---

## 4. Especificación de datos iniciales (`bd/seed.sql`)

### 4.1 Orden obligatorio
1. **`usuarios` (primero):** generar los hashes con `bcrypt` (coste `10`) desde `backend/`:
   ```bash
   node -e "console.log(require('bcrypt').hashSync('Admin12345', 10))"
   node -e "console.log(require('bcrypt').hashSync('Cliente12345', 10))"
   ```
   Insertar exactamente estas credenciales de demostración (requeridas por Bruno `02`, `02B`, `03` y pruebas `PF-07`):
   ```sql
   INSERT INTO usuarios (nombre, correo, contrasena, rol) VALUES
   ('Administrador', 'admin@panaderia.com', 'PEGAR_AQUI_EL_HASH_DE_Admin12345', 'admin'),
   ('Cliente Demo', 'cliente@panaderia.com', 'PEGAR_AQUI_EL_HASH_DE_Cliente12345', 'cliente');
   ```
2. **`productos` (segundo):**
   - **Invariante obligatorio:** el producto con `id = 1` **debe tener `stock >= 50`** y `disponible = true` (usado por Bruno `10 Pedido sin stock` y `11 Pedido con stock`).
   - **Seed base del Plan ACA:**
     ```sql
     INSERT INTO productos (nombre, descripcion, precio, stock, categoria, imagen_url, disponible) VALUES
     ('Pan de bono', 'Pan de bono recién horneado', 1500, 50, 'Panes', '', true),
     ('Croissant', 'Croissant de mantequilla', 3500, 30, 'Panes', '', true),
     ('Pastel de pollo', 'Hojaldre relleno de pollo', 4500, 20, 'Salados', '', true),
     ('Torta de chocolate', 'Porción de torta de chocolate', 7000, 15, 'Postres', '', true),
     ('Café americano', 'Café recién hecho', 3000, 100, 'Bebidas', '', true),
     ('Jugo de naranja', 'Jugo natural', 4000, 40, 'Bebidas', '', true);
     ```
   - *Nota opcional de marca (Miga Madre):* Si el equipo decide ampliar el catálogo con productos de `index.html` (Hogaza de masa madre, Baguette, Rollo de canela, Espresso, Tostada de aguacate, etc.), puede agregarlos **después** de asegurar que `id = 1` mantiene `stock >= 50` y `disponible = true`. El endpoint `GET /api/menu` agrupa dinámicamente por el valor de `categoria`.
3. **`horarios` (tercero — los 7 días de `0` domingo a `6` sábado):**
   ```sql
   INSERT INTO horarios (dia_semana, hora_apertura, hora_cierre, cupo_por_franja, activo) VALUES
   (0, '08:00', '14:00', 20, true),
   (1, '07:00', '19:00', 20, true),
   (2, '07:00', '19:00', 20, true),
   (3, '07:00', '19:00', 20, true),
   (4, '07:00', '19:00', 20, true),
   (5, '07:00', '19:00', 20, true),
   (6, '08:00', '17:00', 20, true);
   ```
   - *Nota de pruebas:* Bruno petición `13` valida `expect(res.body.length).to.equal(7)` y la petición `14` reserva el `2027-06-15` (martes, `dia_semana = 2`) a las `10:00`. Mantener los 7 registros asegura que las pruebas pasen sin fricción.

---

## 5. Consultas y patrones SQL críticos (consumidos por `backend/`)

### 5.1 Creación transaccional de pedido con bloqueo de fila
```sql
BEGIN;
SELECT id, nombre, precio, stock, disponible FROM productos WHERE id = $1 FOR UPDATE;
UPDATE productos SET stock = stock - $1 WHERE id = $2;
INSERT INTO pedidos (usuario_id, total) VALUES ($1, $2) RETURNING *;
INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, precio_unitario) VALUES ($1, $2, $3, $4);
COMMIT;
-- En error: ROLLBACK;
```

### 5.2 Cancelación de pedido y devolución de stock
Dentro de transacción (`BEGIN` ... `COMMIT`):
1. Verificar pedido existente, permisos y `estado = 'pendiente'` (si es cliente).
2. Cambiar `pedidos.estado = 'cancelado'`.
3. Por cada fila en `detalle_pedido`, ejecutar `UPDATE productos SET stock = stock + $1 WHERE id = $2`.

### 5.3 Cálculo de cupos ocupados por franja de reserva
```sql
SELECT COALESCE(SUM(num_personas), 0) AS ocupados
FROM reservas
WHERE fecha = $1 AND hora = $2 AND estado <> 'cancelada';
```
`cupos_libres = horario.cupo_por_franja - ocupados`.

---

## 6. Operación y despliegue de la BD

### Desarrollo local con Docker (recomendado)
```bash
docker run --name panaderia-db -e POSTGRES_PASSWORD=postgres123 -e POSTGRES_DB=panaderia -p 5432:5432 -d postgres:16
docker exec -i panaderia-db psql -U postgres -d panaderia < bd/schema.sql
docker exec -i panaderia-db psql -U postgres -d panaderia < bd/seed.sql
```

### Integración con `docker-compose.yml` (local y AWS EC2)
Montar los scripts de `bd/` en el servicio `db`:
```yaml
volumes:
  - pgdata:/var/lib/postgresql/data
  - ./bd/schema.sql:/docker-entrypoint-initdb.d/01-schema.sql
  - ./bd/seed.sql:/docker-entrypoint-initdb.d/02-seed.sql
```
> Los scripts de `docker-entrypoint-initdb.d` solo se ejecutan cuando el volumen `pgdata` está vacío. Para reinicializar en pruebas: `docker compose down -v`.

### Alternativa opcional con AWS RDS (Free Tier)
```bash
psql "host=ENDPOINT user=postgres dbname=panaderia" -f bd/schema.sql
psql "host=ENDPOINT user=postgres dbname=panaderia" -f bd/seed.sql
```

---

## 7. Criterios de aceptación (Checklist BD)

- [ ] `bd/schema.sql` crea las 6 tablas sin errores en PostgreSQL 16 limpio.
- [ ] `bd/seed.sql` carga 2 usuarios con hash `bcrypt` (`$2b$10$`), >= 6 productos (`id = 1` con `stock >= 50`) y 7 horarios (`dia_semana` 0 a 6).
- [ ] Los `CHECK` rechazan `precio <= 0`, `stock < 0`, `cantidad <= 0`, `num_personas < 1` o `> 10`, `hora_cierre <= hora_apertura` y roles/estados fuera de catálogo.
- [ ] Intentar borrar un producto presente en `detalle_pedido` devuelve error de llave foránea `23503`.
- [ ] El MER está guardado en `bd/mer/MER.drawio` y exportado en alta resolución (zoom 200%) en `docs/MER.png`.
