# SPEC_REST — Contrato de API REST y Colección de Pruebas Bruno

> **Fuente oficial:** [`../Plan_ACA_Ingenieria_Web_Equipo_Detallado.md`](../Plan_ACA_Ingenieria_Web_Equipo_Detallado.md) (Secciones 6.2, 6.3, Acuerdos técnicos y Yurany Paso 7).
> **Agente responsable:** Agente Contrato REST ([`./AGENTS.md`](./AGENTS.md)).
> **Consumidores:** `frontend/` (Caren), `backend/` (Cristian y Leonardo), `qa/` (Yurany).

---

## 1. Convenciones globales de la API

- **URL base local:** `http://localhost:3000/api`
- **URL base AWS:** `http://<IP_PUBLICA_EC2>:3000/api`
- **Documentación interactiva:** `GET /api-docs` (Swagger UI) · **Salud:** `GET /api/salud` → `200 { "ok": true }`
- **Content-Type:** `application/json; charset=utf-8`
- **Autenticación:** `Authorization: Bearer <JWT>` (vigencia `2h`)
- **Sobre de error estándar (`400`, `401`, `403`, `404`, `500`):**
  ```json
  {
    "error": "Solicitud inválida",
    "mensaje": "Explicación clara para mostrar en el frontend"
  }
  ```

---

## 2. Catálogo completo de endpoints (20 endpoints + salud)

| # | Método | Ruta | Acceso | Códigos HTTP | Responsable backend |
| --- | --- | --- | --- | --- | --- |
| 0 | `GET` | `/api/salud` | Público | `200` | Cristian |
| 1 | `POST` | `/api/auth/register` | Público | `201`, `400` | Leonardo |
| 2 | `POST` | `/api/auth/login` | Público | `200`, `400`, `401` | Leonardo |
| 3 | `GET` | `/api/productos` | Público | `200` | Cristian |
| 4 | `GET` | `/api/productos/:id` | Público | `200`, `404` | Cristian |
| 5 | `POST` | `/api/productos` | Admin | `201`, `400`, `401`, `403` | Cristian |
| 6 | `PUT` | `/api/productos/:id` | Admin | `200`, `400`, `401`, `403`, `404` | Cristian |
| 7 | `DELETE` | `/api/productos/:id` | Admin | `200`, `400`, `401`, `403`, `404` | Cristian |
| 8 | `POST` | `/api/pedidos` | Cliente | `201`, `400`, `401`, `404` | Cristian |
| 9 | `GET` | `/api/pedidos` | Cliente / Admin | `200`, `401` | Cristian |
| 10 | `GET` | `/api/pedidos/:id` | Cliente / Admin | `200`, `401`, `403`, `404` | Cristian |
| 11 | `PATCH` | `/api/pedidos/:id/estado` | Admin | `200`, `400`, `401`, `403`, `404` | Cristian |
| 12 | `DELETE` | `/api/pedidos/:id` | Cliente / Admin | `200`, `400`, `401`, `403`, `404` | Cristian |
| 13 | `GET` | `/api/menu` | Público | `200` | Cristian |
| 14 | `GET` | `/api/horarios` | Público | `200` | Cristian |
| 15 | `PUT` | `/api/horarios/:id` | Admin | `200`, `400`, `401`, `403`, `404` | Cristian |
| 16 | `GET` | `/api/reservas/disponibilidad` | Público | `200`, `400` | Leonardo |
| 17 | `POST` | `/api/reservas` | Cliente | `201`, `400`, `401` | Leonardo |
| 18 | `GET` | `/api/reservas` | Cliente / Admin | `200`, `401` | Leonardo |
| 19 | `PATCH` | `/api/reservas/:id/estado` | Admin | `200`, `400`, `401`, `403`, `404` | Leonardo |
| 20 | `DELETE` | `/api/reservas/:id` | Cliente / Admin | `200`, `401`, `404` | Leonardo |

---

## 3. Esquemas JSON canónicos (Request / Response)

### 3.1 Auth
- **`POST /api/auth/register`**
  - Request: `{ "nombre": "Ana Pérez", "correo": "ana@test.com", "contrasena": "Clave12345" }`
  - Response `201`: `{ "id": 3, "nombre": "Ana Pérez", "correo": "ana@test.com", "rol": "cliente" }`
- **`POST /api/auth/login`**
  - Request: `{ "correo": "cliente@panaderia.com", "contrasena": "Cliente12345" }`
  - Response `200`:
    ```json
    {
      "token": "eyJhbGciOiJIUzI1NiIs...",
      "usuario": { "id": 2, "nombre": "Cliente Demo", "correo": "cliente@panaderia.com", "rol": "cliente" }
    }
    ```

### 3.2 Productos y Menú
- **Objeto `Producto`:**
  ```json
  {
    "id": 1,
    "nombre": "Pan de bono",
    "descripcion": "Pan de bono recién horneado",
    "precio": 1500,
    "stock": 50,
    "categoria": "Panes",
    "imagen_url": "",
    "disponible": true
  }
  ```
- **`GET /api/menu` — Response `200`:** objeto agrupado por `categoria` (solo `disponible = true`):
  ```json
  {
    "Panes": [{ "id": 1, "nombre": "Pan de bono", "precio": 1500, "stock": 50, "categoria": "Panes", "disponible": true }],
    "Bebidas": [{ "id": 5, "nombre": "Café americano", "precio": 3000, "stock": 100, "categoria": "Bebidas", "disponible": true }]
  }
  ```

### 3.3 Pedidos
- **`POST /api/pedidos`**
  - Request: `{ "items": [{ "producto_id": 1, "cantidad": 2 }] }`
  - Response `201`: `{ "id": 1, "usuario_id": 2, "fecha": "2026-12-13T17:00:00.000Z", "estado": "pendiente", "total": "3000.00" }`
- **`PATCH /api/pedidos/:id/estado`**
  - Request: `{ "estado": "preparando" }` (`pendiente` | `preparando` | `entregado` | `cancelado`).

### 3.4 Horarios
- **Objeto `Horario` (`GET /api/horarios` devuelve arreglo de 7 elementos ordenados por `dia_semana` 0..6):**
  ```json
  {
    "id": 2,
    "dia_semana": 1,
    "hora_apertura": "07:00:00",
    "hora_cierre": "19:00:00",
    "cupo_por_franja": 20,
    "activo": true
  }
  ```
- **`PUT /api/horarios/:id`:** `{ "hora_apertura": "07:00", "hora_cierre": "19:00", "cupo_por_franja": 20, "activo": true }`

### 3.5 Reservas
- **`GET /api/reservas/disponibilidad?fecha=2027-06-15` — Response `200`:**
  ```json
  [
    { "hora": "07:00", "cupos_libres": 20 },
    { "hora": "08:00", "cupos_libres": 18 }
  ]
  ```
- **`POST /api/reservas`**
  - Request: `{ "fecha": "2027-06-15", "hora": "10:00", "num_personas": 2, "notas": "" }`
  - Response `201`: `{ "id": 1, "usuario_id": 2, "fecha": "2027-06-15", "hora": "10:00:00", "num_personas": 2, "estado": "pendiente", "notas": "" }`
- **`PATCH /api/reservas/:id/estado`**
  - Request: `{ "estado": "confirmada" }` (`confirmada` | `cancelada`).

---

## 4. Especificación de la colección Bruno (`16 + 02B = 17 peticiones`)

### Ambientes
- `local`: `baseUrl = http://localhost:3000/api`
- `aws`: `baseUrl = http://IP_PUBLICA_DE_AWS:3000/api`

### Orden exacto de ejecución (carpetas: `Auth`, `Productos`, `Pedidos`, `Horarios`, `Reservas`)

| ID QA | # | Nombre y carpeta | Método y URL | Auth, cuerpo JSON y Post-Response Vars | Aserciones (`Tests`) | Tipo |
| --- | --- | --- | --- | --- | --- | --- |
| API-01 | 1 | `01 Registro valido` (Auth) | `POST {{baseUrl}}/auth/register` | Sin auth. `{ "nombre": "Cliente Prueba", "correo": "cliente{{$timestamp}}@test.com", "contrasena": "Clave12345" }` | `res.status === 201` | Éxito |
| API-02 | 2 | `02 Login cliente` (Auth) | `POST {{baseUrl}}/auth/login` | Sin auth. `{ "correo": "cliente@panaderia.com", "contrasena": "Cliente12345" }`. Var: `tokenCliente = res.body.token` | `res.status === 200` + `expect(res.body.token).to.be.a("string")` | Éxito |
| API-02B | 2B | `02B Login admin` (Auth) | `POST {{baseUrl}}/auth/login` | Sin auth. `{ "correo": "admin@panaderia.com", "contrasena": "Admin12345" }`. Var: `tokenAdmin = res.body.token` | `res.status === 200` | Éxito |
| API-03 | 3 | `03 Login clave incorrecta` (Auth) | `POST {{baseUrl}}/auth/login` | Sin auth. `{ "correo": "cliente@panaderia.com", "contrasena": "incorrecta" }` | `res.status === 401` | Error |
| API-04 | 4 | `04 Listar productos` (Productos) | `GET {{baseUrl}}/productos` | Sin auth ni cuerpo | `res.status === 200` + `expect(res.body).to.be.an("array")` | Éxito |
| API-05 | 5 | `05 Producto inexistente` (Productos) | `GET {{baseUrl}}/productos/9999` | Sin auth ni cuerpo | `res.status === 404` | Error |
| API-06 | 6 | `06 Crear producto admin` (Productos) | `POST {{baseUrl}}/productos` | `Bearer {{tokenAdmin}}`. `{ "nombre": "Pan de prueba", "descripcion": "Producto de prueba", "precio": 1500, "stock": 20, "categoria": "Panes", "imagen_url": "", "disponible": true }`. Var: `productoId = res.body.id` | `res.status === 201` | Éxito |
| API-07 | 7 | `07 Crear producto precio negativo` (Productos) | `POST {{baseUrl}}/productos` | `Bearer {{tokenAdmin}}`. Igual que 06 con `"precio": -100` | `res.status === 400` | Error |
| API-08 | 8 | `08 Crear producto sin token` (Productos) | `POST {{baseUrl}}/productos` | Sin auth. Igual que 06 | `res.status === 401` | Error |
| API-09 | 9 | `09 Actualizar producto` (Productos) | `PUT {{baseUrl}}/productos/{{productoId}}` | `Bearer {{tokenAdmin}}`. Igual que 06 con `"precio": 1800` | `res.status === 200` | Éxito |
| API-10 | 10 | `10 Pedido sin stock` (Pedidos) | `POST {{baseUrl}}/pedidos` | `Bearer {{tokenCliente}}`. `{ "items": [{ "producto_id": 1, "cantidad": 9999 }] }` | `res.status === 400` | Error |
| API-11 | 11 | `11 Pedido con stock` (Pedidos) | `POST {{baseUrl}}/pedidos` | `Bearer {{tokenCliente}}`. `{ "items": [{ "producto_id": 1, "cantidad": 2 }] }` | `res.status === 201` | Éxito |
| API-12 | 12 | `12 Eliminar producto` (Productos) | `DELETE {{baseUrl}}/productos/{{productoId}}` | `Bearer {{tokenAdmin}}` | `res.status === 200` | Éxito |
| API-13 | 13 | `13 Listar horarios` (Horarios) | `GET {{baseUrl}}/horarios` | Sin auth ni cuerpo | `res.status === 200` + `expect(res.body.length).to.equal(7)` | Éxito |
| API-14 | 14 | `14 Reserva valida` (Reservas) | `POST {{baseUrl}}/reservas` | `Bearer {{tokenCliente}}`. `{ "fecha": "2027-06-15", "hora": "10:00", "num_personas": 2, "notas": "" }` | `res.status === 201` | Éxito |
| API-15 | 15 | `15 Reserva fuera de horario` (Reservas) | `POST {{baseUrl}}/reservas` | `Bearer {{tokenCliente}}`. Igual que 14 con `"hora": "03:00"` | `res.status === 400` | Error |
| API-16 | 16 | `16 Reserva sin token` (Reservas) | `POST {{baseUrl}}/reservas` | Sin auth. Igual que 14 | `res.status === 401` | Error |

### Reglas anti-error de la colección
1. La petición `01` usa `{{$timestamp}}` para no repetir correos; si tu versión de Bruno no interpola esa variable, cambia el correo manualmente en cada ejecución.
2. Las peticiones `10` y `11` usan el producto `id = 1` del seed (y NO `{{productoId}}`) porque `{{productoId}}` se elimina en la petición `12` y PostgreSQL bloquea eliminar productos con pedidos.
3. Si la petición `14` se ejecuta muchas veces hasta llenar el cupo (`20` personas), cambia la fecha futura o reinicia el volumen de BD.
4. Ejecutar siempre la colección completa en orden para capturas y demo; exportar además a formato Postman (`Panaderia-API.postman_collection.json`).
