# Guía de Desarrollo Frontend — Miga Madre Panadería

> **Referencias obligatorias:**
> - Prototipo visual base: [`../index.html`](../index.html) (**Miga Madre — Panadería de masa madre y café · La Soledad, Bogotá**)
> - Plan de trabajo y requerimientos: [`../Plan_ACA_Ingenieria_Web_Equipo_Detallado.md`](../Plan_ACA_Ingenieria_Web_Equipo_Detallado.md) (Caren Pasos 1–6)
> - Contrato API REST: [`../rest/SPEC_REST.md`](../rest/SPEC_REST.md)

Esta guía explica **cómo transformar la landing estática de `index.html` en la aplicación React + Vite + Tailwind de 7 vistas conectadas a la API**, conservando intacta su dirección de arte editorial ("lino de panadero").

---

## 1. Sistema de diseño (extraído de `index.html`)

### 1.1 Paleta de colores ("Lino de panadero")
Definir los tokens en `frontend/src/index.css` (con Tailwind v4 `@import "tailwindcss";` y `@theme`) respetando modo claro y modo oscuro automático (`prefers-color-scheme: dark` y `[data-theme="dark"]`):

| Token CSS | Modo claro | Modo oscuro | Uso en la interfaz |
| --- | --- | --- | --- |
| `--flour` | `#f4f2ec` | `#12162b` | Fondo general de página (harina) y texto sobre secciones invertidas |
| `--paper` | `#ffffff` | `#1a2040` | Tarjetas, inputs, formularios, mapa y modales |
| `--ink` | `#1b2a6b` | `#eef0fa` | Tinta principal (azul cobalto), bordes primarios, botón principal, fondo de sección Horarios |
| `--soft` | `#56608a` | `#a5acce` | Textos secundarios, descripciones, placeholders, eyebrows, puntos guía |
| `--crust` | `#b85f0c` | `#f0a04a` | Único acento (corteza tostada): énfasis en titulares `<em>`, etiquetas `De la casa`, focus outline, pin de mapa |
| `--line` | `#d3d5e2` | `#2f3663` | Divisores finos de filas, bordes suaves de inputs y bloques |
| `--crumb` | `#ecd29a` | `#ecd29a` | Miga cálida: ícono de logo, fondo de hogaza `#corte`, resaltado de la fila `hoy` en Horarios |
| Estado abierto | `#6fe39a` | `#6fe39a` | Punto indicador verde dentro de la píldora `.estado.abierto` |

### 1.2 Tipografía (cargar en `frontend/index.html`)
Incluir las tres fuentes de Google Fonts exactamente como en `../index.html`:
- **Display (`--display`):** `Bricolage Grotesque` (`wght 400..800`, `wdth 75..100`) — `font-stretch: 78%–80%`, `line-height: 0.98`, `letter-spacing: -0.01em` para `h1`, `h2`, `h3`, `.logo` y métricas destacadas.
- **Cuerpo (`--body`):** `Instrument Sans` (`400, 500, 600`) — texto base `17px/1.55`, formularios, navegación y botones.
- **Monoespaciada (`--mono`):** `DM Mono` (`400, 500`, `font-variant-numeric: tabular-nums`) — eyebrows uppercase (`letter-spacing: 0.14em`), precios COP, horarios, estados, contadores y tags.

### 1.3 Patrones visuales distintivos a conservar
- **Botones pill (`.btn` y `.btn.sec`):** bordes `rounded-full` con `border-[1.5px] border-[var(--ink)]`, micro-elevación `hover:-translate-y-0.5`.
- **Chips de filtro y pestañas (`.chip`):** píldoras con borde `--ink` que se invierten (`bg-[var(--ink)] text-[var(--flour)]`) cuando `aria-pressed="true"` o pestaña activa.
- **Franja de lino (`.lino`):** divisor de `26px` con `repeating-linear-gradient` en azul cobalto entre el Hero y el resto de contenido.
- **Tablero editorial de carta:** filas con nombre + tags + línea guía punteada (`border-b-2 border-dotted`) + precio tabular `$ 18.000`.
- **Accesibilidad:** `:focus-visible` con `outline: 3px solid var(--crust); outline-offset: 3px`, `prefers-reduced-motion: reduce` desactivando animaciones/preloader.

---

## 2. Arquitectura de archivos en `frontend/`

```text
frontend/
├── index.html                   # Título "Miga Madre Panadería" + Google Fonts
├── vite.config.js               # plugins: [react(), tailwindcss()]
├── .env.example                 # VITE_API_URL y VITE_USE_MOCK
└── src/
    ├── main.jsx                 # <BrowserRouter><AuthProvider><CartProvider><App /></CartProvider></AuthProvider></BrowserRouter>
    ├── App.jsx                  # <Navbar /> + <main><Routes>...</Routes></main> + <Footer />
    ├── index.css                # @import "tailwindcss"; + variables :root / dark + utilidades Miga Madre
    ├── context/
    │   ├── AuthContext.jsx      # usuario, token, iniciarSesion(), cerrarSesion() sincronizados con localStorage
    │   └── CartContext.jsx      # items, agregar(), actualizarCantidad(), quitar(), vaciar(), totalEstimado
    ├── services/
    │   ├── api.js               # axios.create({ baseURL: VITE_API_URL }) + interceptor JWT + mensajeError(err)
    │   ├── mock.js              # Datos mock con el esquema exacto de rest/SPEC_REST.md
    │   ├── authService.js       # login, register
    │   ├── productosService.js  # getProductos, getProductoPorId, getMenu, crear/actualizar/eliminarProducto
    │   ├── pedidosService.js    # crearPedido, getPedidos, getPedidoPorId, cambiarEstadoPedido, cancelarPedido
    │   ├── horariosService.js   # getHorarios, actualizarHorario
    │   └── reservasService.js   # getDisponibilidad, crearReserva, getReservas, cambiarEstadoReserva, cancelarReserva
    ├── components/
    │   ├── Navbar.jsx           # Header sticky glass + estado vivo Bogotá + carrito + menú móvil hamburguesa
    │   ├── Footer.jsx           # Pie de página editorial de Miga Madre
    │   ├── ProductCard.jsx      # Fila/tarjeta editorial del menú con precio COP, badge Agotado y enlace a /menu/:id
    │   ├── RutaPrivada.jsx      # Redirige a /login si no hay token
    │   ├── RutaAdmin.jsx        # Redirige a / si usuario.rol !== 'admin' (PF-07)
    │   ├── Mensaje.jsx          # Banner accesible para estados error/éxito/info (role="alert" / "status")
    │   ├── ViajeMiga.jsx        # Preloader canvas 3D opcional de index.html (1 vez por sesión + botón repetir)
    │   ├── CorteHogaza.jsx      # Canvas procedural de la hogaza del Hero (#corte)
    │   └── MapaParkWay.jsx      # SVG ilustrado del Park Way + botón copiar dirección
    └── pages/
        ├── Inicio.jsx           # Vista 1 (/)
        ├── Menu.jsx             # Vista 2a (/menu)
        ├── ProductoDetalle.jsx  # Vista 2b (/menu/:id)
        ├── Login.jsx            # Vista 3 (/login)
        ├── Pedidos.jsx          # Vista 4 (/pedidos)
        ├── Reservas.jsx         # Vista 5 (/reservas)
        ├── Horarios.jsx         # Vista 6 (/horarios)
        └── Admin.jsx            # Vista 7 (/admin)
```

---

## 3. Guía vista por vista (integrando `index.html` + Plan ACA)

### Barra de navegación global (`Navbar.jsx`)
- Mantiene el header sticky semitransparente (`.nav`) y el isotipo `.logo` (círculo corteza/miga + **Miga Madre**).
- Enlaces principales con `<Link>`: `Inicio` (`/`), `Menú` (`/menu`), `Horarios` (`/horarios`), `Reservas` (`/reservas`), `Mis pedidos` (`/pedidos`, con contador de carrito si > 0), `Admin` (`/admin`, visible solo si `rol === 'admin'`), y botón `Entrar` (`/login`) o `Salir`.
- **Píldora de estado vivo (`.estado`):** calcula en hora de Bogotá (`America/Bogota`) usando `GET /api/horarios` si la panadería está abierta o cerrada (reemplaza el array estático `HORAS` de `index.html`).
- **Responsivo (`PF-06`):** enlaces en fila `hidden md:flex`, botón hamburguesa `md:hidden` con `useState` que despliega el menú vertical en celular (`375px`).

### Vista 1 — `Inicio.jsx` (`/`)
- **Preloader `ViajeMiga.jsx`:** opcional al primer ingreso de la sesión (`sessionStorage.getItem('viajeVisto')`), respetando `prefers-reduced-motion`, tecla `Escape` y botón `Saltar`.
- **Hero (`1.15fr / 0.85fr` en escritorio, 1 columna en móvil):**
  - Eyebrow: `Panadería de masa madre y café · La Soledad, Bogotá`
  - `<h1>`: `Pan de 72 horas, café de <em>30 segundos.</em>`
  - Botones pill: **Ver menú** (`/menu`), **Reservar visita** (`/reservas`) y botón secundario **Viajar por la miga otra vez**.
  - Derecha: componente `CorteHogaza.jsx` (`<canvas>` con pie de figura).
- **Franja `.horneada` + divisor `.lino`**.
- **Resumen de horarios:** tarjetas/tira resumida alimentada desde `GET /api/horarios` con enlace a `/horarios`.
- **3 accesos directos:** tarjetas editoriales hacia **Menú**, **Mis pedidos** y **Reservas**.
- **Sección "Cómo llegar" (`MapaParkWay.jsx`):** mapa SVG ilustrado + datos de ubicación + botón `Copiar dirección`.

### Vista 2 — `Menu.jsx` (`/menu`) y `ProductoDetalle.jsx` (`/menu/:id`)
- **`Menu.jsx` (hereda el diseño de `#carta` en `index.html`):**
  - Carga `GET /api/menu` con `useEffect` (maneja `cargando`, `error`, `datos`).
  - Barra de filtros sticky: chip `Todas` + **un chip dinámico por cada clave del objeto devuelto por `/api/menu`** (así funciona igual con `Panes`, `Salados`, `Postres`, `Bebidas` del seed o categorías ampliadas de Miga Madre) + campo `#buscar` con normalización sin tildes (`normalize('NFD')`).
  - Contador `aria-live="polite"` (`"X de Y productos"`).
  - Lista responsiva de 2 columnas en escritorio (`md:columns-2` o `grid-cols-1 md:grid-cols-2`), 1 columna en móvil. Cada ítem (`ProductCard.jsx`) muestra nombre, descripción, línea punteada guía, precio formateado en COP (`$ 1.500`), badge **`Agotado`** si `!disponible || stock === 0`, y navega a `/menu/:id`.
- **`ProductoDetalle.jsx` (`/menu/:id`):**
  - Lee `id` con `useParams()`, consulta `GET /api/productos/:id`.
  - Muestra categoría (eyebrow mono), título display, imagen (o placeholder editorial en tono `--crumb` si `imagen_url` está vacío), descripción, precio COP y stock actual.
  - Selector de cantidad y botón pill **`Agregar al pedido`** (guarda en `CartContext`; deshabilitado si `stock === 0 || !disponible`) + enlace volver a `/menu`.

### Vista 3 — `Login.jsx` (`/login`)
- Tarjeta centrada en `--paper` con borde `1.5px solid var(--ink)` y dos pestañas pill: **Iniciar sesión** y **Crear cuenta**.
- **Validaciones en cliente antes de llamar a la API (obligatorias para `PF-01` y `PF-02`):**
  - Todos los campos requeridos.
  - Correo válido con `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` (`PF-01`: no dispara petición HTTP si falla).
  - En registro: contraseña de mínimo 8 caracteres (`PF-02`).
  - Errores claros debajo de cada campo en rojo accesible (`text-red-700 dark:text-red-400`).
- Al hacer login exitoso: guardar `token` y `usuario` en `AuthContext` + `localStorage` y navegar a `/admin` si `usuario.rol === 'admin'` o a `/` si es `cliente`.

### Vista 4 — `Pedidos.jsx` (`/pedidos` — protegida con `<RutaPrivada>`)
- **Bloque superior — Tu pedido (carrito):**
  - Lista de productos en `CartContext` con botones `+` / `-`, eliminación y total estimado en `DM Mono` (con nota de que el total final lo confirma el servidor).
  - Botón **`Confirmar pedido`** → `POST /api/pedidos` con `{ items: [{ producto_id, cantidad }] }`. Si responde `201`, vacía carrito y recarga historial; si responde `400` (stock insuficiente), muestra `err.response.data.mensaje` en `<Mensaje />` (`PF-05`).
- **Bloque inferior — Historial (`GET /api/pedidos`):**
  - Tarjetas o tabla (`overflow-x-auto`) con `#ID`, fecha, total COP, detalle de productos y badge de estado:
    - `pendiente` (amarillo) · `preparando` (azul) · `entregado` (verde) · `cancelado` (gris).
  - Botón **`Cancelar`** (`DELETE /api/pedidos/:id`) visible únicamente cuando `estado === 'pendiente'`.

### Vista 5 — `Reservas.jsx` (`/reservas` — protegida con `<RutaPrivada>`)
- **Bloque superior — Nueva reserva:**
  - `<input type="date" min={hoyColombia} />`, donde `hoyColombia` se calcula en hora local:
    ```js
    const hoyColombia = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .split('T')[0];
    ```
    Validar también en JavaScript al enviar (`fecha >= hoyColombia`) para cubrir **`PF-03`**.
  - Al seleccionar fecha, llamar `GET /api/reservas/disponibilidad?fecha=...` y pintar **solo las franjas con `cupos_libres > 0`** como chips pill seleccionables (mostrando hora y cupos libres, ej. `10:00 · 18 cupos`). Si el día está cerrado o lleno, mostrar aviso claro.
  - Campo `num_personas` (`1` a `10`) y campo opcional `notas`.
  - Al enviar: `POST /api/reservas`. Si responde `400` (fuera de horario o sin cupo), mostrar `err.response.data.mensaje` (`PF-04`).
- **Bloque inferior — Mis reservas (`GET /api/reservas`):**
  - Lista con fecha, hora, personas, notas, badge de estado (`pendiente`, `confirmada`, `cancelada`) y botón **`Cancelar`** (`DELETE /api/reservas/:id`) si no está cancelada.

### Vista 6 — `Horarios.jsx` (`/horarios`)
- Adopta el bloque invertido `#horario` de `index.html`: fondo `--ink`, texto `--flour`, acentos en `--crumb`.
- Consume `GET /api/horarios` y mapea `dia_semana` (`0..6`) con `['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado']`.
- **Columna izquierda:** tabla semántica `.dias` envuelta en `<div className="overflow-x-auto">` con columnas **Día**, **Horario** (`hora_apertura – hora_cierre` o `Cerrado` si `activo === false`) y **Cupo por franja**. La fila correspondiente al día actual en Bogotá lleva el badge **`hoy`** en `--crumb`.
- **Columna derecha:** estado vivo (`Abierto · cierra a las ...` o `Cerrado · abre ...`) + lista de las 3 horneadas de Miga Madre (`6:30 a. m.`, `11:00 a. m.`, `4:00 p. m.`).

### Vista 7 — `Admin.jsx` (`/admin` — protegida con `<RutaAdmin>`)
- Si un usuario sin sesión entra → `/login`; si entra con rol `cliente` → redirige a `/` (**`PF-07`**).
- Interfaz de **4 pestañas pill** con los mismos tokens visuales:
  1. **Productos:** tabla (`overflow-x-auto`) con `Editar` y `Eliminar` (`window.confirm` antes de `DELETE /api/productos/:id`, mostrando error `400` si tiene pedidos asociados) + formulario crear/editar con validaciones (`nombre`, `precio > 0`, `stock >= 0`, `categoria`, `disponible`).
  2. **Pedidos:** tabla de todos los pedidos (con nombre del cliente) y `<select>` para actualizar estado vía `PATCH /api/pedidos/:id/estado`.
  3. **Reservas:** tabla de todas las reservas con botones **`Confirmar`** (`confirmada`) y **`Rechazar`** (`cancelada`) vía `PATCH /api/reservas/:id/estado`.
  4. **Horarios:** formulario por día para editar `hora_apertura`, `hora_cierre`, `cupo_por_franja` y `activo` vía `PUT /api/horarios/:id`.

---

## 4. Arranque rápido y cambio a API real / AWS

```bash
cd frontend
npm create vite@latest . -- --template react
npm install
npm install react-router-dom axios
npm install tailwindcss @tailwindcss/vite
```

1. **Durante el Bloque 1–2 (sin esperar backend):** dejar `VITE_USE_MOCK=true` en `frontend/.env`.
2. **Al conectarse al backend local (Bloque 2):** cambiar a `VITE_USE_MOCK=false`, `VITE_API_URL=http://localhost:3000/api` y reiniciar `npm run dev`.
3. **Prueba `PF-08` contra AWS (Bloque 3):** cambiar `VITE_API_URL=http://IP_PUBLICA_AWS:3000/api`, reiniciar `npm run dev`, abrir `/menu` con DevTools > Network > Fetch/XHR y capturar la respuesta `200` hacia AWS.
4. **Build de producción (Bloque 4):** `npm run build` (genera `dist/` para despliegue opcional en bucket S3 HTTP; no usar Amplify HTTPS mientras la API esté en HTTP).
