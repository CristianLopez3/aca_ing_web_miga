## Issue vinculado (Obligatorio)
Closes #<numero-del-issue>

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
- [ ] La rama usa prefijo válido (`feat/`, `fix/`, `docs/`, `ci/`, `deploy/`), no `main`.
- [ ] Los commits usan prefijos claros (`feat:`, `fix:`, `docs:`, `test:`, `ci:`, `chore:`) y mi cuenta GitHub está asociada.
- [ ] No se suben archivos `.env`, `*.pem`, `*.key`, `node_modules/` ni contraseñas/llaves reales.
- [ ] Cumple el contrato técnico inmutable (`{ error, mensaje }`, códigos HTTP, campos exactos, zona horaria `America/Bogota`).
- [ ] Pruebas locales ejecutadas (`npm test` / `npm run build` / Bruno según corresponda).

## Checklist del revisor (Paso F — meta < 10 min)
- [ ] Revisé `Files changed` sin contraseñas, `.env` ni llaves expuestas.
- [ ] El código cumple lo indicado en el título, el issue y el contrato técnico.
- [ ] Dejé comentarios si algo requiere ajuste o aprobé con `Approve` (mínimo 1 aprobación antes del merge).
