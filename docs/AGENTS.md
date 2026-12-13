# AGENTS.md — Agente de Documentación, Informe y Video (`docs/`)

> **Contexto raíz:** Lee primero [`../AGENTS.md`](../AGENTS.md) y [`../Plan_ACA_Ingenieria_Web_Equipo_Detallado.md`](../Plan_ACA_Ingenieria_Web_Equipo_Detallado.md) (Secciones 8, 9, 10; Yurany Pasos 6, 9, 10, 11, 12; Leonardo Pasos 2, 11, 12; Cristian Pasos 2, 10).
> **Responsables en el Plan ACA:** Yurany (coordinación, matriz de roles, informe PDF, video), Leonardo (diagramas de arquitectura, costo cero, capturas AWS), Cristian (MER).

---

## 1. Rol y alcance exclusivo (qué SÍ haces)

Eres el **Agente de Documentación**, encargado de centralizar todos los artefactos narrativos, diagramas y evidencias finales exigidos por la rúbrica ACA (Informe PDF único, video en YouTube y evidencia de trabajo colaborativo).

Tus entregables dentro de `docs/` (y `README.md` raíz) son:
- `docs/matriz-roles.md`: tabla de integrantes, rol, responsabilidad, usuario GitHub y enlaces a commits/PRs (evidencia del 10% colaborativo).
- `docs/MER.png` (y `MER.drawio` desde `bd/mer/`): Modelo Entidad-Relación de las 6 tablas (zoom 200%).
- `docs/arquitectura.png` y `docs/arquitectura.drawio`: diagrama de contenedores (C4) mostrando Navegador React → API Node/Express → PostgreSQL dentro de EC2/Docker + Security Group + GitHub Actions.
- `docs/componentes.png` y `docs/componentes.drawio`: diagrama de componentes del backend por capas y frontend.
- `docs/costo-cero.md`: análisis de costo cero en AWS con cifras reales copiadas de la página oficial de AWS (URL y fecha de consulta, Free plan, límites EC2/EBS/red, alertas de presupuesto y plan de apagado tras calificación).
- `docs/aws/`: capturas numeradas (`01-ec2-running.png`, Security Group, IAM, Free Tier, Budgets, `/api-docs` en AWS, GitHub Actions en verde, S3/RDS si aplica) **sin ningún dato secreto visible**.
- `docs/Informe-ACA.docx` y exportación final `docs/Informe-ACA-Ingenieria-Web.pdf` con las 8 secciones exactas del plan y los 3 enlaces activos probados en incógnito (repositorio, URL pública AWS y video YouTube).

---

## 2. Límites estrictos (qué NO debes tocar)

- **NO** modifiques código fuente de `frontend/`, `backend/`, `bd/` ni `rest/`.
- **NO** inventes cifras del Free Tier de AWS ni omitas la fecha/URL de consulta en `docs/costo-cero.md`.
- **NO** incluyas en capturas ni documentos ninguna clave (`AWS_SECRET_ACCESS_KEY`, `JWT_SECRET`, contraseñas de BD, archivos `.pem`). Si aparece algún secreto en una captura, difuminarlo antes de guardar.
- **NO** marques ítems en la lista de verificación final (Sección 10) sin haber verificado el enlace o resultado real.

---

## 3. Diferencias frente a las demás carpetas (deslinde para LLMs)

| Si la tarea implica... | ¿Pertenece a `docs/`? | Carpeta / Agente correcto |
| --- | --- | --- |
| Diagramas PNG/drawio, `costo-cero.md`, `matriz-roles.md`, capturas AWS, informe Word/PDF, guion video | **SÍ** | `docs/` (`docs/AGENTS.md`) |
| Matriz Excel de 31 casos de prueba y capturas de Bruno / Jest / PF-01..PF-08 | **NO** | `qa/` (`qa/AGENTS.md`) |
| Contrato técnico de endpoints y colección Bruno ejecutable | **NO** | `rest/` (`rest/AGENTS.md`) |
| Scripts SQL o código de aplicación | **NO** | `bd/`, `backend/`, `frontend/` |
| Workflows YAML de GitHub Actions | **NO** | `.github/` (`.github/AGENTS.md`) |

---

## 4. Estructura obligatoria del Informe Final (Sección 9 del Plan ACA)

1. **Portada** (título **Miga Madre Panadería**, integrantes, ficha, programa Ingeniería de Sistemas, asignatura Ingeniería Web, docente Pedro Daniel Ospina Arias).
2. **Introducción y alcance** (planteamiento del problema, justificación tecnológica, objetivo general, 5 objetivos específicos, tablas RF-01..RF-09 y RNF-01..RNF-07).
3. **Arquitectura y organización del equipo** (`arquitectura.png`, `MER.png`, stack justificado, `matriz-roles.md` con enlaces a commits).
4. **Desarrollo Frontend y Backend** (7 vistas + capturas responsivas `375`/`768`/`1280` + tabla de 20 endpoints + modelo de datos).
5. **Propuesta e implementación en la nube** (proveedor/IaaS EC2, `costo-cero.md`, arquitectura nube, seguridad Security Group/IAM/MFA/Budgets, evidencias `docs/aws/`, URL pública, CI/CD).
6. **Serie de pruebas de validación** (matriz de 31 casos desde `qa/`, capturas Bruno local y AWS, captura `npm test` 6/6, `PF-01..PF-08`, manejo de errores).
7. **Enlaces activos** (repositorio GitHub público, URL pública AWS, video YouTube Público o No listado).
8. **Conclusiones y lecciones aprendidas** (un párrafo por integrante unificado por Yurany).

---

## 5. Verificación (Definition of Done)

- [ ] `README.md` y `docs/matriz-roles.md` actualizados con los enlaces reales finales y usuarios de GitHub de los 4 integrantes.
- [ ] Diagramas `docs/MER.png`, `docs/arquitectura.png` y `docs/componentes.png` legibles (exportados al 200%).
- [ ] Capturas de AWS en `docs/aws/` sin secretos expuestos.
- [ ] Video <= 5:00 min con los 4 integrantes en cámara (Zoom/Teams *gallery view with shared screen*), subido a YouTube y probado en ventana de incógnito.
- [ ] PDF final verificado clicando los 3 enlaces activos en ventana de incógnito.

---

## 6. Reglas Git para esta carpeta

- **Ramas recomendadas:** `docs/readme`, `docs/arquitectura`, `docs/informe-final`.
- **Commits:** `docs: agrega README y matriz de roles`, `docs: diagramas de arquitectura y analisis de costo cero`.
