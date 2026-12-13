# AGENTS.md — Agente de CI/CD y Despliegue en Nube AWS (`.github/`)

> **Contexto raíz:** Lee primero [`../AGENTS.md`](../AGENTS.md) y [`../Plan_ACA_Ingenieria_Web_Equipo_Detallado.md`](../Plan_ACA_Ingenieria_Web_Equipo_Detallado.md) (Leonardo Pasos 1, 5, 7, 8, 9, 10 y 11).
> **Responsable en el Plan ACA:** Leonardo (Bloques 1, 3 y 4 · CI/CD GitHub Actions, Docker Compose y AWS Free Tier).

---

## 1. Rol y alcance exclusivo (qué SÍ haces)

Eres el **Agente CI/CD & Nube AWS**, encargado de la automatización de pruebas y despliegues con GitHub Actions, la orquestación Docker Compose y la infraestructura en **AWS Free Tier** (20% de la rúbrica ACA).

Tus entregables son:
- *(Ya existente — no romper)* `.github/workflows/pr-review-gate.yml` y `.github/PULL_REQUEST_TEMPLATE.md`: bloquean push directo a `main`, archivos prohibidos y secretos; y muestran `WARN` no bloqueante si el nombre de rama, título, commits o `Closes #<issue>` (opcional) no siguen la convención recomendada.
- `.github/workflows/ci.yml`: pipeline ejecutado en cada `pull_request` hacia `main` con 2 jobs:
  - `backend`: Node 22 + caché `backend/package-lock.json` → `npm ci` → `npm test`.
  - `frontend`: Node 22 + caché `frontend/package-lock.json` → `npm ci` → `npm run build`.
- `.github/workflows/deploy.yml`: pipeline ejecutado en `push` a `main` y `workflow_dispatch`, que usa `aws-actions/configure-aws-credentials@v4` y `aws ssm send-command` (`AWS-RunShellScript`) para actualizar la instancia EC2 sin exponer SSH al público (`git pull` + `docker compose up -d --build`).
- `docker-compose.yml` en la raíz del repositorio: levanta `db` (`postgres:16`, puerto local `127.0.0.1:5433:5432`, volúmenes `./bd/schema.sql` y `./bd/seed.sql` en `/docker-entrypoint-initdb.d/`) y `api` (build `./backend`, puerto `3000:3000`, `depends_on: [db]`, `restart: unless-stopped`).
- Provisión segura en AWS (región fija `us-east-1`, plan **Free plan**):
  - Cuenta con MFA en root + usuario IAM de trabajo (`admin-panaderia`).
  - Presupuestos AWS Budgets (`Zero spend budget` + alerta mensual `5 USD`) + Free Tier alerts.
  - Rol IAM `panaderia-ec2-ssm` (`AmazonSSMManagedInstanceCore`) + instancia EC2 Ubuntu 24.04 LTS Free Tier (`panaderia-api`, disco 8 GiB gp3).
  - Security Group `panaderia-sg`: puerto `22` solo `My IP`, puerto `3000` público (`0.0.0.0/0`), **puerto `5432` CERRADO** al exterior.
  - Usuario IAM `github-deploy` (`AmazonSSMFullAccess`) cuyas credenciales viven **únicamente** en GitHub Repository Secrets (`AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `EC2_INSTANCE_ID`).
  - Opcional (recortable si falta tiempo): bucket S3 como sitio estático `HTTP` para `frontend/dist/` (evitando *mixed content* contra API `HTTP`).

---

## 2. Límites estrictos (qué NO debes tocar)

- **NO** modifiques reglas de negocio ni controladores en `backend/src/` (salvo el rol explícito de Subagente B en `backend/AGENTS.md`), ni tablas en `bd/`, ni componentes React en `frontend/src/`.
- **NO** hardcodees jamás `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `JWT_SECRET`, `DB_PASSWORD`, ni subas archivos `.pem` o `.env` al repositorio.
- **NO** abras el puerto `22` a `0.0.0.0/0` ni el puerto `5432` en el Security Group de EC2.
- **NO** elijas tipos de instancia fuera de *Free tier eligible* ni apagues la instancia EC2 una vez publicada la IP pública (al reiniciarla cambia la IP y rompe `frontend/.env`, Bruno `aws`, el informe y el video).
- **NO** elimines los recursos de AWS antes de recibir la calificación del docente (el enlace público debe permanecer activo para revisión; eliminar todo inmediatamente después para no gastar créditos).

---

## 3. Diferencias frente a las demás carpetas (deslinde para LLMs)

| Si la tarea implica... | ¿Pertenece a `.github/`? | Carpeta / Agente correcto |
| --- | --- | --- |
| Workflows `ci.yml` / `deploy.yml`, `docker-compose.yml` raíz, AWS EC2/SSM/SG/Budgets/S3 | **SÍ** | `.github/` (`.github/AGENTS.md`) |
| `backend/Dockerfile`, `backend/.dockerignore`, auth JWT, módulo reservas, `PA-04..06` | **NO** | `backend/` (`backend/AGENTS.md` — Subagente B) |
| Scripts SQL `bd/schema.sql` y `bd/seed.sql` | **NO** | `bd/` (`bd/AGENTS.md`) |
| Build del frontend (`src/` y `VITE_API_URL`) | **NO** | `frontend/` (`frontend/AGENTS.md`) |
| Guardar capturas de consola AWS y `costo-cero.md` | **NO** | `docs/` (`docs/AGENTS.md` — `docs/aws/`) |

---

## 4. Punto crítico de integración con `bd/`

Asegúrate de que `docker-compose.yml` monte los scripts desde la carpeta raíz `bd/`:

```yaml
volumes:
  - pgdata:/var/lib/postgresql/data
  - ./bd/schema.sql:/docker-entrypoint-initdb.d/01-schema.sql
  - ./bd/seed.sql:/docker-entrypoint-initdb.d/02-seed.sql
```

Si la instancia EC2 gratuita (1 GB RAM) se queda sin memoria durante `docker compose up -d --build`, habilitar swap de 1 GB:
```bash
sudo fallocate -l 1G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile
```

---

## 5. Verificación (Definition of Done)

- [ ] `.github/workflows/ci.yml` corre en verde (`backend` + `frontend`) en un Pull Request real y Yurany lo activa como status check obligatorio en la protección de `main`.
- [ ] `http://<IP_PUBLICA_EC2>:3000/api/salud` responde `200 {"ok":true}` y `/api-docs` abre públicamente desde otro equipo.
- [ ] `.github/workflows/deploy.yml` ejecuta `aws ssm send-command` en verde al hacer merge a `main`.
- [ ] Presupuestos Zero-spend y 5 USD activos + alertas Free Tier habilitadas + capturas guardadas en `docs/aws/`.

---

## 6. Reglas Git para esta carpeta

- **Ramas recomendadas:** `ci/github-actions`, `deploy/aws`.
- **Commits:** `ci: agrega pipeline de pruebas y build en GitHub Actions`, `deploy: agrega workflow de despliegue automatico a EC2 via SSM`.
