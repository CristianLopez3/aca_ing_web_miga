## Issue vinculado (Opcional)
<!-- Si este PR cierra un issue del tablero, escribe: Closes #<numero-del-issue> -->

## Resumen de cambios
- 

## Capa / Módulo afectado
- [ ] Base de datos (`bd/`)
- [ ] Backend (`backend/`)
- [ ] Contrato REST (`rest/`)
- [ ] Frontend (`frontend/`)
- [ ] QA / Pruebas (`qa/`)
- [ ] CI/CD / Nube AWS (`.github/`)
- [ ] Documentación (`docs/` / `README.md`)

## Checklist del autor (antes de pedir revisión)
- [ ] Trabajé en una rama distinta de `main` (recomendado: `feat/`, `fix/`, `docs/`, `ci/`, `deploy/`).
- [ ] Mis commits tienen mensajes claros y mi cuenta GitHub está asociada (recomendado: `feat:`, `fix:`, `docs:`, `test:`, `ci:`, `chore:`).
- [ ] No se suben archivos `.env`, `*.pem`, `*.key`, `node_modules/` ni contraseñas/llaves reales.
- [ ] Cumple el contrato técnico inmutable (`{ error, mensaje }`, códigos HTTP, campos exactos, zona horaria `America/Bogota`).
- [ ] Pruebas locales ejecutadas (`npm test` / `npm run build` / Bruno según corresponda).

## Checklist del revisor (Paso F — meta < 10 min)
- [ ] Revisé `Files changed` sin contraseñas, `.env` ni llaves expuestas.
- [ ] El código cumple lo indicado en el título, el issue y el contrato técnico.
- [ ] Dejé comentarios si algo requiere ajuste o aprobé con `Approve` (mínimo 1 aprobación antes del merge).
