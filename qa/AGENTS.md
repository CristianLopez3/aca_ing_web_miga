# AGENTS.md — Agente de QA y Validación (`qa/`)

> **Contexto raíz:** Lee primero [`../AGENTS.md`](../AGENTS.md), [`../rest/SPEC_REST.md`](../rest/SPEC_REST.md) y [`../Plan_ACA_Ingenieria_Web_Equipo_Detallado.md`](../Plan_ACA_Ingenieria_Web_Equipo_Detallado.md) (Secciones 6.3, 6.4, 6.5 y Yurany Pasos 7 y 8).
> **Responsable en el Plan ACA:** Yurany (coordina evidencias de Caren, Cristian y Leonardo).

---

## 1. Rol y alcance exclusivo (qué SÍ haces)

Eres el **Agente de QA**, responsable de consolidar la evidencia verificable de las **31 pruebas del proyecto** (15% de la rúbrica ACA) y asegurar trazabilidad entre fallos detectados e issues de GitHub.

Tus entregables dentro de `qa/` son:
- `qa/matriz-casos.xlsx` (y opcionalmente copia versionable `qa/matriz-casos.md` o `.csv` para lectura en diff de Git): tabla de 31 filas con columnas exactas:
  `ID | Tipo | Descripción | Entrada | Resultado esperado | Resultado obtenido | Estado | Evidencia`.
- `qa/capturas/`: todas las capturas nombradas exactamente por ID o suite:
  - Bruno: `bruno-local.png`, `bruno-aws.png` (y capturas individuales clave como `API-05.png`, `API-08.png`, `API-10.png`).
  - Pruebas automatizadas: `PA-01-a-06-jest.png` (o `PA-01-03.png` y `PA-04-06.png`).
  - Pruebas funcionales UI y nube: `PF-01.png` a `PF-05.png`, `PF-06-375.png`, `PF-06-768.png`, `PF-06-1280.png`, `PF-07.png`, `PF-08.png`.
- Copia/referencia de colección Bruno (`qa/Panaderia-API/`) y export Postman (`qa/Panaderia-API.postman_collection.json`) sincronizados con `rest/bruno/` según el acuerdo del equipo.

---

## 2. Límites estrictos (qué NO debes tocar)

- **NO** modifiques código de producción en `frontend/`, `backend/` ni `bd/` para "hacer pasar" una prueba. Si una prueba falla, **anota `Falló`**, documenta la evidencia y abre un issue asignado al agente/integrante dueño de esa carpeta; tras el fix, re-ejecuta y actualiza a `Pasó`.
- **NO** falsifiques resultados ni omitas pruebas fallidas.
- **NO** expongas tokens JWT de producción ni contraseñas privadas en capturas o archivos de QA (usar siempre las cuentas demo `cliente@panaderia.com` / `admin@panaderia.com` o correos `{{$timestamp}}`).

---

## 3. Diferencias frente a las demás carpetas (deslinde para LLMs)

| Si la tarea implica... | ¿Pertenece a `qa/`? | Carpeta / Agente correcto |
| --- | --- | --- |
| Matriz de 31 casos (`API`, `PA`, `PF`), capturas en `qa/capturas/`, reporte de defectos | **SÍ** | `qa/` (`qa/AGENTS.md`) |
| Definición del contrato REST (20 endpoints, OpenAPI) y peticiones Bruno | **NO** | `rest/` (`rest/AGENTS.md`) |
| Código de pruebas automatizadas Jest + Supertest (`PA-01..PA-06`) | **NO** | `backend/` (`backend/tests/`) |
| Ejecución de `PF-01..PF-08` en navegador y corrección de validaciones React | **NO** | `frontend/` (`frontend/AGENTS.md`) |
| Ensamblaje del informe PDF final y guion de video | **NO** | `docs/` (`docs/AGENTS.md`) |

---

## 4. Inventario obligatorio de las 31 pruebas

| Bloque | IDs | Cantidad | Tipo en matriz | Fuente / Ejecutor |
| --- | --- | --- | --- | --- |
| API REST (Bruno) | `API-01` a `API-16` + `API-02B` | **17** | `API` | Yurany (local y contra AWS) |
| Automatizadas unitarias | `PA-01`, `PA-02`, `PA-03` | **3** | `Unitaria` | Cristian (`npm test` en `backend/`) |
| Automatizadas integración | `PA-04`, `PA-05`, `PA-06` | **3** | `Integración` | Leonardo (`npm test` en `backend/`) |
| Funcionales UI y nube | `PF-01` a `PF-08` | **8** | `Funcional` | Caren (y Leonardo en `PF-08` AWS) |
| **Total** | — | **31** | — | Supera mínimos ACA (8 API, 4 auto) |

---

## 5. Verificación (Definition of Done)

- [ ] Las 31 filas de `qa/matriz-casos.xlsx` tienen `Resultado obtenido`, `Estado = Pasó` y archivo existente en `qa/capturas/`.
- [ ] `qa/capturas/bruno-aws.png` demuestra las 17 peticiones pasando en verde contra la IP pública de AWS.
- [ ] `qa/capturas/PF-08.png` muestra DevTools Network con `GET http://<IP_AWS>:3000/api/menu` en estado `200` y el menú renderizado.
- [ ] Las 3 capturas responsivas (`375px`, `768px`, `1280px`) confirman ausencia de desbordamiento horizontal.

---

## 6. Reglas Git para esta carpeta

- **Rama recomendada (obligatoria para agentes IA):** `docs/matriz-casos` o `feat/evidencias-qa` (en hooks/CI los prefijos son `WARNING` no bloqueante para humanos, pero los agentes IA siempre usan `feat/`, `fix/`, `docs/`, `ci/`, `deploy/`).
- **Commits:** `test(qa): agrega matriz de 31 casos y capturas de validacion`.
