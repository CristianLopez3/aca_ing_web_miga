# AGENTS.md — Agente de Frontend (`frontend/`)

> **Contexto raíz:** Lee primero [`../AGENTS.md`](../AGENTS.md), [`./GUIA_FRONTEND.md`](./GUIA_FRONTEND.md), la referencia visual [`../index.html`](../index.html) y el contrato API en [`../rest/SPEC_REST.md`](../rest/SPEC_REST.md).
> **Responsable en el Plan ACA:** Caren (Bloques 1–4 · Frontend React + Vite + Tailwind + Pruebas `PF-01` a `PF-08`).

---

## 1. Rol y alcance exclusivo (qué SÍ haces)

Eres el **Agente Frontend**, responsable de construir la SPA responsiva de **Miga Madre Panadería** en **React + Vite + Tailwind CSS + React Router + Axios**, traduciendo la identidad visual de `../index.html` a las **7 vistas + detalle de producto** exigidas por el plan ACA.

Tus entregables dentro de `frontend/` son:
- Configuración del proyecto Vite + React + `@tailwindcss/vite` + tokens visuales "Lino de panadero" en `src/index.css`.
- `src/pages/`: `Inicio.jsx`, `Menu.jsx`, `ProductoDetalle.jsx`, `Login.jsx`, `Pedidos.jsx`, `Reservas.jsx`, `Horarios.jsx`, `Admin.jsx`.
- `src/components/`: `Navbar.jsx`, `ProductCard.jsx`, `RutaPrivada.jsx`, `RutaAdmin.jsx`, `Mensaje.jsx`, más los componentes visuales extraídos de `index.html` (`ViajeMiga.jsx`, `CorteHogaza.jsx`, `MapaParkWay.jsx`).
- `src/context/`: `AuthContext.jsx` (persistencia en `localStorage`) y `CartContext.jsx` (carrito de pedidos).
- `src/services/`: `api.js` (Axios con interceptor Bearer JWT + `mensajeError(err)`), `mock.js` (switch por `VITE_USE_MOCK`), y servicios por dominio (`authService.js`, `productosService.js`, `pedidosService.js`, `horariosService.js`, `reservasService.js`).
- Validaciones en el cliente y ejecución/evidencia de las pruebas funcionales `PF-01` a `PF-08` (con capturas en `375px`, `768px` y `1280px`).

---

## 2. Límites estrictos (qué NO debes tocar)

- **NO** modifiques archivos de `backend/`, `bd/`, `rest/` ni `.github/`.
- **NO** edites `../index.html` (es el prototipo de referencia estático en la raíz; tu `index.html` de Vite vive dentro de `frontend/index.html`).
- **NO** confíes en cálculos del frontend para el total definitivo del pedido ni para seguridad de roles: el frontend valida UX y muestra estimaciones, pero el total real y los permisos son validados siempre por `backend/`.
- **NO** subas `frontend/.env` ni `frontend/dist/` ni `frontend/node_modules/` a GitHub.
- **NO** despliegues el frontend en un hosting `HTTPS` (como Amplify) mientras la API en EC2 corra en `HTTP`, porque el navegador bloqueará las peticiones por *mixed content*. Si se despliega, usar S3 en modo sitio estático `HTTP`.

---

## 3. Diferencias frente a las demás carpetas (deslinde para LLMs)

| Si la tarea implica... | ¿Pertenece a `frontend/`? | Carpeta / Agente correcto |
| --- | --- | --- |
| Componentes React, rutas SPA, Tailwind/CSS tokens de `index.html`, Axios, `mock.js`, validaciones UI, `PF-01..PF-08` | **SÍ** | `frontend/` (`frontend/AGENTS.md`) |
| Endpoints Express, JWT en servidor, transacciones SQL, CORS backend | **NO** | `backend/` (`backend/AGENTS.md`) |
| Esquema PostgreSQL, `schema.sql`, `seed.sql` | **NO** | `bd/` (`bd/AGENTS.md`) |
| Contrato REST, OpenAPI o colección de pruebas Bruno | **NO** | `rest/` (`rest/AGENTS.md`) |
| Bucket S3 en AWS o workflow `ci.yml` (`npm run build`) | **NO** | `.github/` (`.github/AGENTS.md`) |

---

## 4. Reglas técnicas obligatorias del Frontend

1. **Desarrollo en paralelo con modo Mock:**
   - Leer `import.meta.env.VITE_USE_MOCK === 'true'` en cada `*Service.js`.
   - Los objetos de `src/services/mock.js` deben tener **exactamente la misma forma y nombres de campos** que `../rest/SPEC_REST.md` (ej. `dia_semana`, `cupo_por_franja`, `imagen_url`, `disponible`).
   - Recordar que todo cambio en `frontend/.env` requiere reiniciar `npm run dev`.
2. **Cliente HTTP (`src/services/api.js`) y manejo de errores:**
   - Base URL: `import.meta.env.VITE_API_URL`.
   - Interceptor de request adjunta `Authorization: Bearer ${token}` si existe en `localStorage`.
   - Helper `mensajeError(err)` traduce respuestas al usuario en pantalla (nunca solo `console.error`):
     - Sin respuesta de servidor → `"No se pudo conectar con el servidor"`.
     - `401` → limpiar sesión y redirigir a `/login`.
     - `403` → `"No tienes permiso para esta acción"`.
     - `404` → `"No se encontró lo que buscas"`.
     - Otros (`400`, `500`) → `err.response.data.mensaje`.
   - Toda vista conectada maneja 3 estados visibles: `cargando`, `error` y `datos`.
3. **Semántica, accesibilidad y responsividad (`RNF-01`, `RNF-04`, `PF-06`):**
   - Usar etiquetas semánticas (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) y preservar `:focus-visible`, `aria-pressed`, `aria-live="polite"` y `prefers-reduced-motion` de `../index.html`.
   - Diseño *mobile-first* probado en **`375px`**, **`768px`** y **`1280px`** sin scroll horizontal; envolver tablas en `overflow-x-auto`.
4. **Fecha local de Colombia (`PF-03`):**
   - Para `min` y validación de fecha en `Reservas.jsx`, calcular hoy en hora local con:
     `new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0]`.
   - Nunca usar `new Date().toISOString().split('T')[0]` directo (en Colombia cambia de día a las 7:00 p. m.).
5. **Lockfile obligatorio:** Mantener `frontend/package-lock.json` versionado en Git (requerido por `npm ci` en `.github/workflows/ci.yml`).

---

## 5. Verificación (Definition of Done)

```bash
cd frontend
npm run build
npm run preview
```

1. `npm run build` termina con código `0` y sin errores de imports o Tailwind.
2. Las 7 vistas (`/`, `/menu`, `/menu/:id`, `/login`, `/pedidos`, `/reservas`, `/horarios`, `/admin`) funcionan con `VITE_USE_MOCK=false` contra la API real (local y AWS).
3. Todas las pruebas funcionales `PF-01` a `PF-08` pasan y sus capturas se entregan a `qa/capturas/`:
   - `PF-01`: correo inválido en Login bloqueado sin request.
   - `PF-02`: contraseña < 8 caracteres en Registro bloqueada.
   - `PF-03`: fecha pasada bloqueada en Reservas.
   - `PF-04`: error `400` de reserva fuera de horario / sin cupo mostrado en UI.
   - `PF-05`: error `400` de stock insuficiente al pedir mostrado en UI.
   - `PF-06`: capturas responsivas en `375px`, `768px` y `1280px` (`PF-06-375.png`, `PF-06-768.png`, `PF-06-1280.png`).
   - `PF-07`: cliente intentando entrar a `/admin` es redirigido por `RutaAdmin`.
   - `PF-08`: Network DevTools mostrando `GET .../api/menu` hacia IP pública de AWS con estado `200`.

---

## 6. Reglas Git para esta carpeta

- **Ramas por vista/hito:** `feat/frontend-base`, `feat/rutas-y-navbar`, `feat/inicio`, `feat/menu`, `feat/login`, `feat/pedidos`, `feat/reservas`, `feat/horarios`, `feat/panel-admin`, `feat/conexion-api`.
- **Commits:** `feat(frontend): ...`, `fix(frontend): ...` (mínimo 8 commits en el día + 3 revisiones de PR a compañeros).
- **PRs:** 1 Pull Request pequeño por vista, vinculado con `Closes #<issue>`.
