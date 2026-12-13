**CORPORACIÓN UNIFICADA NACIONAL DE EDUCACIÓN SUPERIOR (CUN)**

Ingeniería Web — ACA

# Plan de trabajo del equipo

Sitio web full-stack de panadería con despliegue en la nube (Free Tier) y suite de pruebas

| Campo | Detalle |
| --- | --- |
| **Integrantes** | Yurany, Leonardo, Caren y Cristian |
| **Docente** | Pedro Daniel Ospina Arias |
| **Proyecto propuesto** | Panadería en línea (menú, pedidos, reservas, horarios y panel de administrador) |
| **Duración** | 1 día (unas 10 horas de trabajo en paralelo, dividido en 4 bloques) |

---

## 1. Resumen de lo que pide la ACA

- Un sitio web full-stack: frontend, backend con API REST y base de datos.
- Mínimo 4 vistas en el frontend, responsivas y conectadas a la API.
- CRUD completo sobre al menos 2 entidades relacionadas, con códigos HTTP correctos.
- Al menos un componente desplegado en la nube con capa gratuita (AWS, GCP u Oracle).
- Pruebas: mínimo 8 peticiones de API (Postman/Bruno), mínimo 4 pruebas automatizadas y matriz de casos.
- Video de máximo 5 minutos con los 4 integrantes visibles en cámara, publicado en YouTube.
- Un único informe en PDF con enlaces activos.
- Evidencia de participación equitativa: commits individuales en GitHub y matriz de roles.

**Rúbrica:** Frontend 20%, Backend 20%, Nube 20%, QA 15%, Video 15%, Trabajo colaborativo 10%.

## 2. Proyecto y tecnologías

Se propone la panadería porque tiene alcance controlado y cumple todo lo que pide la rúbrica. Las tecnologías de la tabla son una propuesta; si el equipo prefiere otras, solo se debe mantener la misma lista de endpoints.

| Capa | Tecnología | Responsable |
| --- | --- | --- |
| **Frontend** | React + Vite + Tailwind CSS + React Router + Axios | Caren |
| **Backend** | Node.js + Express + JWT + bcrypt + Swagger | Cristian y Leonardo |
| **Base de datos** | PostgreSQL | Cristian |
| **Pruebas** | Bruno (API), Jest + Supertest (automatizadas) | Yurany, Cristian, Leonardo |
| **CI/CD** | GitHub Actions + Docker | Leonardo |
| **Nube** | AWS (Free Tier): EC2 y/o RDS / Amplify | Leonardo |
| **Gestión** | GitHub + GitHub Projects | Yurany |

### Módulos del sitio

| Módulo | Qué permite | Quién lo usa |
| --- | --- | --- |
| **Menú** | Ver los productos por categoría con precio y disponibilidad, buscar y filtrar | Público |
| **Horarios** | Consultar los días y horas de atención; el administrador los edita | Público / Admin |
| **Pedidos** | Armar un pedido, ver el historial y el estado (pendiente, preparando, entregado, cancelado) | Cliente / Admin |
| **Reservas** | Reservar fecha, hora y número de personas según el horario y el cupo; ver y cancelar reservas | Cliente / Admin |

### Requerimientos funcionales

| ID | Requerimiento funcional |
| --- | --- |
| **RF-01** | El usuario puede registrarse e iniciar sesión como cliente o administrador. |
| **RF-02** | Cualquier visitante puede consultar el menú por categoría, buscar productos y ver el detalle. |
| **RF-03** | El administrador puede crear, editar y eliminar productos del menú. |
| **RF-04** | El cliente puede crear un pedido con varios productos; el sistema valida el stock y calcula el total. |
| **RF-05** | El cliente puede ver el historial y el estado de sus pedidos y cancelarlos; el administrador cambia el estado. |
| **RF-06** | Cualquier visitante puede consultar los horarios de atención; el administrador puede editarlos. |
| **RF-07** | El cliente puede reservar indicando fecha, hora y número de personas; el sistema valida que la fecha sea futura, que esté dentro del horario de atención y que haya cupo. |
| **RF-08** | El cliente puede consultar y cancelar sus reservas; el administrador puede confirmarlas o rechazarlas. |
| **RF-09** | El sistema restringe las funciones según el rol y responde 401 o 403 cuando no hay permiso. |

### Requerimientos no funcionales

| ID | Requerimiento no funcional |
| --- | --- |
| **RNF-01** | Responsividad: la interfaz se adapta a celular, tableta y escritorio. |
| **RNF-02** | Seguridad: contraseñas cifradas con bcrypt, autenticación con JWT, variables de entorno para secretos y CORS configurado. |
| **RNF-03** | Rendimiento: las respuestas de la API deben tardar menos de 2 segundos en condiciones normales de uso. |
| **RNF-04** | Usabilidad: validaciones en el cliente y mensajes de error claros para el usuario. |
| **RNF-05** | Costo y disponibilidad: despliegue en AWS usando solo recursos de la capa gratuita, con alertas de presupuesto. |
| **RNF-06** | Mantenibilidad: arquitectura por capas, código en Git con Pull Requests revisados y API documentada. |
| **RNF-07** | Integridad de datos: validaciones en el servidor, llaves foráneas y transacciones al crear pedidos. |

**Prioridad de construcción:** 1) Menú y pedidos, 2) Horarios, 3) Reservas. Las reservas se mantienen simples: no hay mesas individuales, solo fecha, hora, número de personas y un cupo máximo por franja. Si el tiempo aprieta, es lo último que se recorta.

## 3. Roles del equipo

| Integrante | Rol | Responsabilidad principal |
| --- | --- | --- |
| **Yurany** | Documentación + QA básico + Coordinación | Repo, GitHub Projects, colección Bruno, matriz de pruebas, informe PDF y video |
| **Caren** | Frontend | React + Vite + Tailwind, 7 vistas (inicio, menú, login, pedidos, reservas, horarios, panel admin), responsividad, validaciones |
| **Cristian** | Backend + BD + REST | MER (6 tablas), PostgreSQL, CRUD de productos, pedidos y horarios, menú, Swagger, pruebas unitarias |
| **Leonardo** | Backend (auth) + CI/CD + Nube | JWT y roles, módulo de reservas, Docker, GitHub Actions, despliegue AWS, pruebas de integración, diagrama de arquitectura |

**Importante:** aunque cada uno tiene un rol, los 4 hacen commits, revisan los Pull Requests de los demás y aparecen en el video.

## 4. Reglas de trabajo en GitHub

- Nadie hace commit directo a main: todo cambio entra con Pull Request.
- Cada Pull Request debe estar vinculado a un issue (escribir 'Closes #número' en la descripción).
- Mínimo 1 aprobación de otro integrante antes del merge (la regla del equipo es que todos revisan).
- Ramas con nombre claro: feat/nombre, fix/nombre, docs/nombre, ci/nombre.
- Mensajes de commit claros, por ejemplo: feat: agrega endpoint de productos.
- Cada uno hace commits con su propia cuenta de GitHub (revisar git config user.name y user.email).
- Nunca subir contraseñas, llaves de AWS ni archivos .env.
- Mínimo por persona para cumplir la rúbrica: 8 commits, 2 Pull Requests propios y revisar al menos 3 Pull Requests de otros.

## 5. Plan para terminar HOY (hora por hora)

Terminar todo hoy es posible solo si los 4 trabajan en paralelo desde la primera hora y siguen este orden. El truco es que Caren, Cristian y Leonardo no se esperan entre sí: la tabla de endpoints de este documento es el contrato, así Caren puede trabajar con datos de prueba mientras el backend se construye.

### 5.1 Antes de empezar (30 minutos, todos juntos)

- Elegir el nombre de la panadería y confirmar el stack. Si alguien no domina una tecnología, cambiarla ahora y no a mitad del día.
- Leonardo crea la cuenta de AWS lo primero, porque la verificación puede tardar. Si AWS se demora o pide algo que no pueden cumplir, el plan B es Google Cloud Run o Firebase (la ACA permite cualquiera de los tres proveedores).
- Cada uno se compromete a hacer commits pequeños y frecuentes con su propia cuenta de GitHub.

### 5.2 Horario del día

| Hora | Yurany | Caren | Cristian | Leonardo |
| --- | --- | --- | --- | --- |
| **0:00 a 0:30**<br>**Bloque 1** | Crea repo, invita al equipo, protege main, crea tablero e issues | Instala Node y crea el proyecto Vite + Tailwind | Instala PostgreSQL (o Docker) y empieza el MER | Crea la cuenta de AWS y la alerta de presupuesto |
| **0:30 a 2:00**<br>**Bloque 1 y 2** | README, matriz de roles, textos base del informe, instala Bruno | Vistas con datos de prueba: inicio, menú, detalle, login | schema.sql, seed.sql, proyecto backend, CRUD de productos y /menu | Login, registro, JWT y middlewares. Entrega a Cristian a la hora 1:30 |
| **2:00 a 4:00**<br>**Bloque 2** | Colección Bruno: peticiones 1 a 9 contra el backend local | Conecta login, menú y pedidos con la API | Pedidos y detalle, horarios (GET y PUT), middleware de errores | Módulo de reservas completo y Dockerfile |
| **4:00 a 5:30**<br>**Bloque 3** | Peticiones 10 a 16, ejecuta la colección y empieza la matriz | Vistas de reservas, horarios y panel de administrador | Swagger y 3 pruebas unitarias | GitHub Actions (CI) y 3 pruebas de integración |
| **5:30 a 7:30**<br>**Bloque 3** | Ejecuta Bruno contra AWS y toma capturas | Apunta VITE_API_URL a AWS, ejecuta PF-01 a PF-08 y captura responsive | Ayuda a subir la base de datos a la nube y corrige errores | Despliega en AWS, URL pública, Security Group y capturas de consola |
| **7:30 a 8:30**<br>**Bloque 4** | Arma el informe con las partes de todos | Texto de frontend y capturas | Texto de backend, MER exportado | Texto de nube y arquitectura. Congelar el código (merge final) |
| **8:30 a 9:15**<br>**Bloque 4** | Ensayo cronometrado y grabación del video (máximo 2 intentos) | Video | Video | Video |
| **9:15 a 10:00**<br>**Bloque 4** | Sube a YouTube, exporta el PDF, verifica todos los enlaces y entrega | Revisa el PDF | Revisa el PDF | Revisa el PDF |

### 5.3 Reglas para ir rápido

- Un Pull Request pequeño cada 45 a 60 minutos y no uno gigante al final. Revisar los Pull Requests de los demás en menos de 10 minutos.
- Si algo se traba más de 30 minutos, pedir ayuda al equipo en lugar de seguir solos.
- A las 7:30 se congela el código. Desde ahí solo se arreglan errores graves, no se agregan funciones.
- Hacer capturas durante el día, no al final: cada prueba exitosa, cada pantalla y cada consola de AWS.

### 5.4 Si el tiempo aprieta: qué recortar (en este orden)

- Edición de horarios desde el panel de administrador (se dejan cargados desde el seed y solo se muestran).
- Filtro por categoría y búsqueda en el menú.
- Swagger: la ACA permite una tabla descriptiva de endpoints (la de este documento sirve).
- Despliegue del frontend en la nube: basta con el backend o la base de datos en AWS.

**Lo que no se recorta:** el despliegue en AWS, las pruebas (Bruno, automatizadas y matriz), el video con los 4 en cámara, el informe en PDF y los commits de todos. Son lo que pide la rúbrica.

### 5.5 Git en 6 comandos (para quien lo necesite)

| Paso | Comando |
| --- | --- |
| **Clonar el repo (una vez)** | git clone URL_DEL_REPO |
| **Crear tu rama** | git checkout -b feat/nombre-de-la-tarea |
| **Guardar cambios** | git add .   y luego   git commit -m "feat: descripcion corta" |
| **Subir la rama** | git push -u origin feat/nombre-de-la-tarea |
| **Abrir Pull Request** | En GitHub: Compare & pull request, escribir 'Closes #numero' y pedir revisión |
| **Actualizar tu copia** | git checkout main   y luego   git pull |

## 6. Modelo de datos y endpoints

### 6.1 Modelo de datos (base para el MER)

| Tabla | Campos principales | Relación |
| --- | --- | --- |
| **usuarios** | id, nombre, correo (único), contrasena (cifrada), rol (cliente/admin) | 1 usuario tiene muchos pedidos |
| **productos** | id, nombre, descripcion, precio, stock, categoria, imagen_url, disponible (sí/no) | 1 producto aparece en muchos detalles |
| **pedidos** | id, usuario_id (FK), fecha, estado (pendiente/preparando/entregado/cancelado), total | 1 pedido tiene muchos detalles |
| **detalle_pedido** | id, pedido_id (FK), producto_id (FK), cantidad, precio_unitario | Une pedidos y productos |
| **horarios** | id, dia_semana (0 a 6), hora_apertura, hora_cierre, cupo_por_franja, activo | Define cuándo se puede reservar |
| **reservas** | id, usuario_id (FK), fecha, hora, num_personas, estado (pendiente/confirmada/cancelada), notas | 1 usuario tiene muchas reservas |

### 6.2 Endpoints de la API

| Método | Ruta | Acceso | Respuestas |
| --- | --- | --- | --- |
| **POST** | /api/auth/register | Público | 201, 400 |
| **POST** | /api/auth/login | Público | 200, 400, 401 |
| **GET** | /api/productos | Público | 200 |
| **GET** | /api/productos/:id | Público | 200, 404 |
| **POST** | /api/productos | Admin | 201, 400, 401, 403 |
| **PUT** | /api/productos/:id | Admin | 200, 400, 401, 403, 404 |
| **DELETE** | /api/productos/:id | Admin | 200, 401, 403, 404 |
| **POST** | /api/pedidos | Cliente | 201, 400 (sin stock), 401 |
| **GET** | /api/pedidos | Cliente / Admin | 200, 401 |
| **GET** | /api/pedidos/:id | Cliente / Admin | 200, 401, 403, 404 |
| **PATCH** | /api/pedidos/:id/estado | Admin | 200, 400, 401, 403, 404 |
| **DELETE** | /api/pedidos/:id | Cliente / Admin | 200, 401, 404 |
| **GET** | /api/menu | Público | 200 |
| **GET** | /api/horarios | Público | 200 |
| **PUT** | /api/horarios/:id | Admin | 200, 400, 401, 403, 404 |
| **GET** | /api/reservas/disponibilidad | Público | 200, 400 |
| **POST** | /api/reservas | Cliente | 201, 400 (fuera de horario o sin cupo), 401 |
| **GET** | /api/reservas | Cliente / Admin | 200, 401 |
| **PATCH** | /api/reservas/:id/estado | Admin | 200, 400, 401, 403, 404 |
| **DELETE** | /api/reservas/:id | Cliente / Admin | 200, 401, 404 |

### 6.3 Colección de pruebas Bruno (16 peticiones)

Cada petición debe tener al menos una aserción automática (código de estado) y casos de éxito y de error.

| # | Petición | Esperado | Tipo |
| --- | --- | --- | --- |
| **1** | POST /auth/register con datos válidos | 201 | Éxito |
| **2** | POST /auth/login con credenciales correctas (guardar token) | 200 y trae token | Éxito |
| **3** | POST /auth/login con contraseña incorrecta | 401 | Error |
| **4** | GET /productos | 200 y lista | Éxito |
| **5** | GET /productos/9999 (no existe) | 404 | Error |
| **6** | POST /productos como admin con datos válidos | 201 | Éxito |
| **7** | POST /productos con precio negativo | 400 | Error |
| **8** | POST /productos sin token | 401 | Error |
| **9** | PUT /productos/:id como admin | 200 | Éxito |
| **10** | POST /pedidos con cantidad mayor al stock | 400 | Error |
| **11** | POST /pedidos con stock suficiente | 201 | Éxito |
| **12** | DELETE /productos/:id como admin | 200 | Éxito |
| **13** | GET /horarios | 200 y lista de días | Éxito |
| **14** | POST /reservas con fecha futura dentro del horario | 201 | Éxito |
| **15** | POST /reservas fuera del horario de atención | 400 | Error |
| **16** | POST /reservas sin token | 401 | Error |

### 6.4 Pruebas funcionales de interfaz y conectividad con la nube (8)

Estas pruebas se ejecutan a mano en el navegador y se documentan con captura en la matriz.

| ID | Prueba funcional de interfaz y nube | Resultado esperado | Responsable |
| --- | --- | --- | --- |
| **PF-01** | Login con correo inválido | El formulario muestra error y no envía la petición | Caren |
| **PF-02** | Registro con contraseña corta | Muestra el mensaje de validación | Caren |
| **PF-03** | Reserva con fecha pasada | El formulario no permite enviarla | Caren |
| **PF-04** | Reserva fuera de horario o sin cupo | Muestra el mensaje 400 que devuelve la API | Caren |
| **PF-05** | Pedido con cantidad mayor al stock | Muestra el mensaje de stock insuficiente | Caren |
| **PF-06** | Vistas en 375, 768 y 1280 px | Sin desbordes y con el menú adaptado | Caren |
| **PF-07** | Cliente intenta abrir el panel de administrador | Se bloquea o redirige | Caren |
| **PF-08** | Frontend consume la API desplegada en AWS | El menú carga datos reales; en Network se ve la URL de AWS con estado 200 | Caren y Leonardo |

### 6.5 Pruebas automatizadas (6)

Se ejecutan con npm test y también en GitHub Actions en cada Pull Request.

| ID | Prueba automatizada | Herramienta | Responsable |
| --- | --- | --- | --- |
| **PA-01** | El total del pedido se calcula correctamente | Jest (unitaria) | Cristian |
| **PA-02** | Pedido con cantidad mayor al stock es rechazado | Jest (unitaria) | Cristian |
| **PA-03** | Un error inesperado responde 500 con formato { error, mensaje } | Jest (unitaria) | Cristian |
| **PA-04** | Login correcto devuelve 200 y token | Jest + Supertest (integración) | Leonardo |
| **PA-05** | Ruta de administrador sin permiso devuelve 401 o 403 | Jest + Supertest (integración) | Leonardo |
| **PA-06** | Reserva fuera del horario devuelve 400 | Jest + Supertest (integración) | Leonardo |

## 7. Tareas por integrante

Cada integrante tiene aquí todos sus pasos, uno por uno, con lo que hay que hacer, dónde hacer clic, qué escribir y qué resultado se espera ver. Primero se lee la guía común y los acuerdos técnicos (valen para los 4) y luego la parte de cada persona. Los nombres de las ramas, los Pull Requests y los commits son los que sirven de evidencia del 10% de trabajo colaborativo, así que se usan tal cual. Los números de los Bloques son los de la sección 5.2.

### Guía común para los 4: Git, GitHub y Pull Requests

Esta guía se hace una sola vez al principio y se consulta cada vez que haya que subir trabajo. Todos los comandos se escriben en la terminal de VS Code (menú Terminal > New Terminal). En Windows, si la terminal abre PowerShell, cambiar a Git Bash con la flecha que está junto al signo + de la terminal y elegir Git Bash. Los comandos son los mismos en Windows, Mac y Linux.

**Paso A. Instalar los programas (cada uno en su computador)**

- **Git:** entrar a git-scm.com/downloads, descargar la versión para su sistema, abrir el instalador y presionar Next en todas las pantallas dejando las opciones por defecto, hasta Install. Al terminar, abrir una terminal y escribir git --version. Debe responder algo como git version 2.xx.
- **Node.js:** entrar a nodejs.org y descargar el botón que dice LTS (la versión estable). Instalar con Next, Next, Install. Verificar con node -v y npm -v; cada uno debe mostrar un número de versión.
- **Visual Studio Code:** entrar a code.visualstudio.com, descargar, instalar y marcar la casilla Add to PATH si aparece.
- **Cuenta de GitHub:** entrar a github.com, presionar Sign up, escribir correo, contraseña y nombre de usuario, resolver la verificación y confirmar el correo con el código que llega. Cada uno le pasa su nombre de usuario a Yurany por el grupo.

**Paso B. Decirle a Git quién eres (importante para que tus commits cuenten)**

- En la terminal escribir estas dos líneas cambiando los datos por los tuyos:

  ```bash
  git config --global user.name "Nombre Apellido"
  git config --global user.email "correo@ejemplo.com"
  ```

- El correo debe ser el mismo que tienes registrado en GitHub (GitHub > foto de perfil > Settings > Emails). Si usas otro correo, GitHub no te asocia los commits y no aparecerás en el historial del repositorio, que es justo la evidencia del 10% de trabajo colaborativo.
- Comprobar con git config --global --list. Deben aparecer user.name y user.email correctos.

**Paso C. Aceptar la invitación al repositorio**

- Cuando Yurany te invite, llega un correo de GitHub con el asunto que empieza por Invitation to collaborate. Abrirlo y presionar View invitation, y luego Accept invitation.
- Si no llega el correo: entrar a github.com, clic en el ícono de campana (notificaciones) o abrir directamente la URL del repositorio; arriba aparece un aviso para aceptar.
- Resultado esperado: al abrir el repositorio ves el botón verde Code y, en Settings, ya no te dice que no tienes permiso.

**Paso D. Clonar el repositorio (una sola vez)**

- Abrir el repositorio en GitHub, presionar el botón verde Code, dejar seleccionada la pestaña HTTPS y presionar el ícono de copiar junto a la URL.
- En la terminal ir a la carpeta donde quieres trabajar (por ejemplo Documentos) y clonar:

  ```bash
  cd ~/Documents
  git clone URL_COPIADA
  cd nombre-del-repositorio
  code .
  ```

- La primera vez Windows abre una ventana de Git Credential Manager: elegir Sign in with your browser, iniciar sesión en GitHub y autorizar. Si pide usuario y contraseña en la terminal, la contraseña no es la de GitHub sino un token: usar mejor la ventana del navegador.
- code . abre la carpeta del repositorio en VS Code. Resultado esperado: en el panel izquierdo ves las carpetas frontend, backend, docs y qa.

**Paso E. El ciclo de trabajo para CADA tarea (siempre igual)**

- 1) Actualizar tu copia: git checkout main y luego git pull.
- 2) Crear tu rama con el nombre de la tarea: git checkout -b feat/nombre-de-la-tarea. Prefijos permitidos: feat/ (función nueva), fix/ (corrección), docs/ (documentación), ci/ (automatización), deploy/ (nube).
- 3) Trabajar: editar archivos en VS Code y guardar (Ctrl+S).
- 4) Ver qué cambió: git status. Los archivos modificados aparecen en rojo.
- 5) Preparar los cambios: git add . (el punto significa todo). Si git status muestra un archivo .env o la carpeta node_modules, NO hacer commit: avisar a Yurany para corregir el .gitignore.
- 6) Guardar el commit con un mensaje claro: git commit -m "feat: agrega endpoint de productos". Prefijos del mensaje: feat, fix, docs, test, ci, chore.
- 7) Repetir los pasos 3 a 6 las veces que haga falta. Es mejor muchos commits pequeños que uno gigante.
- 8) Subir la rama a GitHub: la primera vez git push -u origin feat/nombre-de-la-tarea; las siguientes veces solo git push.
- 9) Abrir el Pull Request: entrar al repositorio en GitHub; aparece un recuadro amarillo con el botón Compare & pull request. Presionarlo.
- 10) Llenar el Pull Request: en Title escribir un título claro (por ejemplo feat: CRUD de productos). En la descripción escribir qué se hizo y, en una línea aparte, Closes #7 (cambiando 7 por el número del issue de esa tarea; así GitHub cierra el issue y lo mueve a Hecho cuando se hace el merge). A la derecha, en Reviewers, elegir a un compañero; en Assignees, elegirte a ti. Presionar Create pull request.
- 11) Avisar por el grupo: "PR listo para revisar" con el enlace. Quien lo revise tiene 10 minutos.
- 12) Si piden cambios: corregir en tu computador, repetir git add, git commit y git push. El Pull Request se actualiza solo.
- 13) Cuando tenga la aprobación (marca verde Approved): presionar el botón verde Merge pull request y luego Confirm merge. Después presionar Delete branch (borra la rama en GitHub; el historial queda).
- 14) Volver a empezar en tu computador: git checkout main y git pull. Así empiezas la siguiente tarea con todo lo nuevo de los demás.

**Paso F. Revisar el Pull Request de otro compañero (mínimo 3 por persona)**

- Entrar al repositorio > pestaña Pull requests > clic en el título del PR que te pidieron revisar.
- Abrir la pestaña Files changed. Las líneas verdes son lo agregado y las rojas lo eliminado. Leer con calma: ¿hay contraseñas o llaves? ¿hay un archivo .env? ¿el código hace lo que dice el título?
- Para comentar una línea: pasar el mouse sobre el número de la línea, presionar el signo + azul, escribir el comentario y presionar Start a review.
- Cuando termines, presionar el botón verde Review changes (arriba a la derecha de la pestaña), escribir un comentario corto como Revisado, todo bien, elegir Approve y presionar Submit review. Si algo está mal, elegir Request changes y explicar qué corregir.
- Esa aprobación queda guardada y es la evidencia de que revisaste. No aprobar sin leer.

**Paso G. Si GitHub dice "This branch has conflicts"**

- Significa que dos personas cambiaron la misma parte de un archivo. No es grave. En la terminal, estando en tu rama:

  ```bash
  git checkout main
  git pull
  git checkout feat/tu-rama
  git merge main
  ```

- Git avisa qué archivos tienen conflicto. Abrirlos en VS Code: aparecen marcas `<<<<<<<`, `=======` y `>>>>>>>` con tres botones encima: Accept Current Change (queda lo tuyo), Accept Incoming Change (queda lo del otro) y Accept Both Changes (quedan los dos). Elegir lo correcto, guardar, y luego git add . , git commit -m "fix: resuelve conflicto" y git push.
- Los archivos donde más pasa esto son src/app.js del backend (cada uno agrega su línea app.use) y package.json. En esos casi siempre se elige Accept Both Changes. Si pasan más de 30 minutos, pedir ayuda al grupo.

**Paso H. Lo que NUNCA se sube a GitHub**

- Archivos .env (contraseñas, JWT_SECRET, URL de la base de datos), la carpeta node_modules, archivos .pem (llave de AWS) y cualquier llave o contraseña de AWS. Se suben solo los archivos .env.example con valores de ejemplo.
- Si por error se sube una contraseña o llave: avisar de inmediato al grupo, cambiar esa contraseña o llave (en AWS, borrar la llave y crear otra) y no confiar en borrar el commit, porque el historial queda guardado.

### Acuerdos técnicos entre los 4 (el contrato)

Para que Caren, Cristian y Leonardo trabajen al mismo tiempo sin esperarse, estas reglas se cumplen tal cual. Si alguien necesita cambiar una, avisa al grupo antes de hacerlo.

| Tema | Acuerdo |
| --- | --- |
| Formato de errores | Todo error responde JSON con la forma { "error": "texto corto", "mensaje": "explicación para el usuario" } y el código HTTP que corresponda. |
| Login | POST /api/auth/login responde 200 con { "token": "...", "usuario": { "id", "nombre", "correo", "rol" } }. El rol es cliente o admin. |
| Registro | POST /api/auth/register recibe { nombre, correo, contrasena }. La contraseña tiene mínimo 8 caracteres. El rol siempre queda como cliente; nunca se acepta el rol que venga en el cuerpo. Correo repetido responde 400. |
| Listas | GET /api/productos, /api/pedidos, /api/horarios y /api/reservas responden un arreglo JSON. GET /api/menu responde un objeto cuyas claves son las categorías, por ejemplo { "Panes": [ ... ], "Bebidas": [ ... ] }. |
| Nombres de campos | Los mismos de la tabla del modelo de datos (sección 6.1): nombre, precio, stock, categoria, imagen_url, disponible, usuario_id, num_personas, etc. |
| Pedido nuevo | POST /api/pedidos recibe { "items": [ { "producto_id": 1, "cantidad": 2 } ] }. El total lo calcula el backend. Responde 201 con el pedido creado (incluye id y total). |
| Reserva nueva | POST /api/reservas recibe { "fecha": "2027-03-15", "hora": "10:00", "num_personas": 2, "notas": "" }. Fecha en formato AAAA-MM-DD y hora en formato HH:MM de 24 horas. |
| Disponibilidad | GET /api/reservas/disponibilidad?fecha=AAAA-MM-DD responde un arreglo [ { "hora": "08:00", "cupos_libres": 12 } ]. Las franjas son de una hora, desde la apertura hasta antes del cierre. El frontend muestra solo las que tienen cupos_libres mayor a 0. |
| Cupo | cupo_por_franja es el máximo de PERSONAS por franja de una hora. Los cupos libres son el cupo menos la suma de num_personas de las reservas no canceladas de esa fecha y hora. |
| Días de la semana | dia_semana va de 0 a 6 y 0 es domingo, 1 lunes, 2 martes, 3 miércoles, 4 jueves, 5 viernes y 6 sábado. |
| Estados | Pedido: pendiente, preparando, entregado, cancelado. Reserva: pendiente, confirmada, cancelada. En las reservas, rechazar equivale a poner cancelada. DELETE de un pedido o una reserva no borra la fila: cambia el estado a cancelado o cancelada (y el pedido devuelve el stock). |
| Autenticación | Toda ruta protegida recibe el encabezado Authorization: Bearer EL_TOKEN. Sin token responde 401; con token válido pero sin el rol necesario responde 403. |
| Puertos | Backend en el puerto 3000 (URL base http://localhost:3000/api). Frontend de Vite en el puerto 5173. |
| Datos de demostración | Administrador: admin@panaderia.com con contraseña Admin12345. Cliente: cliente@panaderia.com con contraseña Cliente12345. El producto con id 1 debe tener stock de al menos 50. Los horarios de lunes a domingo quedan cargados desde el seed. |

### Yurany — Documentación + QA básico + Coordinación

**Objetivo:** organizar el repositorio y GitHub Projects, crear la colección de pruebas en Bruno, la matriz de casos de prueba, armar el informe PDF y coordinar el video.

#### Pasos a seguir

**Paso 1. Crear el repositorio (Bloque 1, primeros 15 minutos)**

- Entrar a github.com e iniciar sesión. Arriba a la derecha presionar el signo + y elegir New repository.
- **Repository name:** un nombre sin espacios y en minúsculas, por ejemplo panaderia-fullstack. **Description:** ACA Ingeniería Web CUN - Sitio web full-stack de panadería.
- **Visibility:** elegir Public. Motivo: en la versión gratuita de GitHub la protección de ramas solo funciona en repositorios públicos, y además el docente debe poder abrir el enlace sin permisos. Aquí no habrá contraseñas ni llaves porque nadie las sube.
- Marcar la casilla Add a README file. En Add .gitignore abrir la lista y elegir la plantilla Node. En License se puede dejar None.
- Presionar el botón verde Create repository. Resultado esperado: aparece la página del repositorio con un README.md y un .gitignore.
- Clonar el repositorio en tu computador (Guía común, Paso D) y abrirlo con code .
- Crear las cuatro carpetas. Git no guarda carpetas vacías, por eso a cada una se le agrega un archivo vacío llamado .gitkeep. En la terminal:

  ```bash
  mkdir frontend backend docs qa
  touch frontend/.gitkeep backend/.gitkeep docs/.gitkeep qa/.gitkeep
  ```

- Abrir el archivo .gitignore en VS Code, comprobar que contiene las líneas node_modules y .env, y agregar al final estas dos líneas: `*.pem` y `*.key` (llaves de AWS). Guardar.
- Subir esta estructura directamente a main. Es la única vez que se hace así, porque la protección todavía no está activa (se activa en el Paso 3):

  ```bash
  git add .
  git commit -m "chore: estructura inicial de carpetas y gitignore"
  git push
  ```

**Paso 2. Invitar a Leonardo, Caren y Cristian**

- En el repositorio presionar la pestaña Settings (arriba, la última a la derecha). En el menú de la izquierda buscar la sección Access y presionar Collaborators. Si GitHub pide la contraseña, escribirla.
- Presionar el botón verde Add people. En el cuadro escribir el nombre de usuario de GitHub (o el correo) de un compañero, elegirlo en la lista y presionar Add NOMBRE to this repository. Repetir con los otros dos.
- Avisar al grupo que revisen el correo y acepten la invitación (Guía común, Paso C). Volver a Settings > Collaborators y comprobar que los tres aparecen sin la etiqueta Pending invite. Hasta que acepten no se les puede asignar issues ni pedir revisiones.

**Paso 3. Activar la protección de la rama main**

- Settings > en el menú izquierdo, sección Code and automation, clic en Branches.
- Presionar Add classic branch protection rule (si en tu pantalla solo aparece Add branch ruleset, ver la variante al final de este paso).
- En Branch name pattern escribir main.
- Marcar la casilla Require a pull request before merging. Se despliegan más opciones: marcar Require approvals y, en el desplegable Required number of approvals before merging, dejar 1.
- Opcional pero recomendado: bajar y marcar Do not allow bypassing the above settings. Con eso ni quien creó el repositorio puede saltarse la regla, y la evidencia de revisión queda limpia.
- Presionar el botón verde Create al final de la página. Resultado esperado: en Branches aparece la regla para main. Desde ahora git push directo a main es rechazado.
- Variante con Rulesets: Settings > Rules > Rulesets > New ruleset > New branch ruleset. Ruleset name: proteger-main. Enforcement status: Active. En Target branches presionar Add target > Include default branch. En Rules marcar Require a pull request before merging y poner Required approvals en 1. Presionar Create.
- Más adelante, cuando Leonardo tenga el workflow de pruebas funcionando, volver a esta regla y marcar Require status checks to pass before merging y elegir las verificaciones backend y frontend (solo aparecen en la lista después de haberse ejecutado al menos una vez).

**Paso 4. Crear el tablero de GitHub Projects**

- En el repositorio abrir la pestaña Projects (si no aparece: Settings > General > Features > marcar Projects). Presionar New project.
- Elegir la plantilla Board (tablero tipo Kanban) y presionar Create project. Ponerle el nombre Panadería ACA.
- El tablero trae columnas como Todo, In Progress y Done. Cambiarles el nombre: presionar los tres puntos de la columna > Edit details > escribir el nombre. Dejar cuatro columnas: Por hacer, En progreso, En revisión y Hecho. Si falta una, presionar el signo + a la derecha de las columnas para agregarla.
- Verificar que el proyecto quede vinculado al repositorio (en el proyecto: menú de los tres puntos > Settings > Manage access, o desde el repositorio: Projects > Link a project). Así los issues del repositorio pueden agregarse al tablero.

**Paso 5. Crear un issue por cada tarea**

- En el repositorio abrir la pestaña Issues > New issue.
- En Title escribir el nombre de la tarea, por ejemplo feat: CRUD de productos. En la descripción pegar los pasos de esa tarea que están en este documento (los de cada integrante).
- A la derecha: en Assignees elegir a la persona responsable; en Projects elegir Panadería ACA; en Labels (opcional) elegir backend, frontend, qa, docs o cloud. Presionar Submit new issue.
- Repetir hasta tener, como mínimo, estos issues: Yurany (README, matriz de roles, colección Bruno parte 1, colección Bruno parte 2, matriz de casos, informe, video). Caren (proyecto base, vista inicio, vista menú y detalle, login y registro, pedidos, reservas, horarios, panel admin, conexión con AWS). Cristian (MER, schema y seed, CRUD de productos, pedidos, menú y horarios, errores y Swagger, pruebas unitarias). Leonardo (diagrama de arquitectura, autenticación, reservas, Docker, GitHub Actions, despliegue en AWS, pruebas de integración).
- Cada issue recibe un número que aparece junto al título (por ejemplo #7). Pasar la lista de números al grupo: se usan en los Pull Requests con la frase Closes #7.
- Mover las tarjetas: arrastrarlas entre columnas del tablero. Al hacer merge de un Pull Request con Closes #número, el issue se cierra y normalmente pasa solo a Hecho.

**Paso 6. README y matriz de roles (Bloque 1 y 2)**

- Crear tu rama: git checkout -b docs/readme. Abrir README.md en VS Code y reemplazar el contenido con esta estructura (completar los datos):

  ```markdown
  # Nombre de la panadería
  Sitio web full-stack para una panadería: menú, pedidos, reservas y horarios.
  ## Integrantes y roles
  - Yurany: documentación, QA y coordinación
  - Caren: frontend (React + Vite + Tailwind)
  - Cristian: backend, base de datos y API REST
  - Leonardo: autenticación, CI/CD y nube (AWS)
  ## Tecnologías
  React, Vite, Tailwind CSS, Node.js, Express, PostgreSQL, Docker, GitHub Actions, AWS.
  ## Cómo ejecutar
  (se completa al final del día)
  ## Enlaces
  Sitio en la nube: (pendiente) | Video: (pendiente) | API: /api-docs
  ```

- Crear el archivo docs/matriz-roles.md con la tabla de roles de la sección 3 de este documento. En formato Markdown se escribe así (agregar una fila por persona y una columna Evidencia que se completa al final con enlaces a Pull Requests y commits):

  ```markdown
  | Integrante | Rol | Responsabilidad | Usuario GitHub | Evidencia |
  |---|---|---|---|---|
  | Yurany | Documentación + QA + Coordinación | Repo, Bruno, matriz, informe, video | usuario | (enlaces al final) |
  ```

- Guardar, hacer git add ., git commit -m "docs: agrega README y matriz de roles", git push -u origin docs/readme y abrir el Pull Request (Guía común, Paso E) con Closes #número del issue. Pedir revisión a Cristian.
- Cuando Cristian suba el MER y Leonardo el diagrama, revisar que estén en docs/ con los nombres MER.png y arquitectura.png.

**Paso 7. Instalar Bruno y crear la colección (Bloque 1 y 2)**

- Entrar a usebruno.com, ir a Downloads, descargar el instalador para tu sistema e instalarlo. Abrir Bruno. Es gratis y guarda cada petición como un archivo de texto, por eso la colección queda dentro del repositorio.
- Crear tu rama: git checkout -b feat/coleccion-bruno.
- En Bruno presionar Create collection (o el menú Collections > Create Collection). En Name escribir Panaderia-API. En Location presionar Browse y elegir la carpeta qa dentro del repositorio clonado. Presionar Create. Resultado esperado: dentro de qa/ aparece una carpeta Panaderia-API.
- Crear los ambientes: arriba a la derecha presionar el desplegable No Environment > Configure > Create. Nombre: local. Agregar una variable llamada baseUrl con valor http://localhost:3000/api y presionar Save. Crear otro ambiente llamado aws con la variable baseUrl con el valor http://IP_PUBLICA_DE_AWS:3000/api (Leonardo entrega la IP; mientras tanto se deja el ambiente creado y se edita después). Seleccionar el ambiente local en el desplegable.
- Crear carpetas dentro de la colección: clic derecho sobre Panaderia-API > New Folder. Crear Auth, Productos, Pedidos, Horarios y Reservas.
- Crear una petición: clic derecho sobre una carpeta > New Request. Name: el nombre de la tabla de abajo (por ejemplo 01 Registro valido). Type: HTTP. Method: el que indica la tabla. URL: la que indica la tabla (siempre empieza con {{baseUrl}}). Presionar Create.
- Si la petición lleva cuerpo: pestaña Body > elegir JSON en el desplegable > pegar el cuerpo de la tabla.
- Si la petición necesita sesión: pestaña Auth > elegir Bearer Token > escribir {{tokenAdmin}} o {{tokenCliente}} según la tabla (las dobles llaves le dicen a Bruno que use una variable).
- Agregar las aserciones: pestaña Tests y pegar un bloque como este (cambiar el número y el texto):

  ```javascript
  test("devuelve el código esperado", function () {
    expect(res.status).to.equal(201);
  });
  ```

- Guardar el token del login para las siguientes peticiones: en la petición de login ir a la pestaña Vars > sección Post Response > agregar una variable con Name tokenCliente (o tokenAdmin) y Value res.body.token. Desde ese momento {{tokenCliente}} vale el token recibido.
- Probar cada petición: presionar la flecha Send (o Ctrl+Enter). A la derecha aparece la respuesta con el código de estado, y en la pestaña Tests el resultado en verde (pasó) o rojo (falló). Necesitas que el backend de Cristian esté corriendo; si todavía no está, dejar las peticiones creadas y probarlas cuando lo suba.

**Peticiones de la colección** (el orden importa porque algunas usan variables de las anteriores). Todas llevan la aserción de código de estado; las marcadas con (+) llevan además la aserción extra indicada.

| # | Nombre y carpeta | Método y URL | Auth y cuerpo JSON | Aserción |
| --- | --- | --- | --- | --- |
| 1 | 01 Registro valido (Auth) | POST {{baseUrl}}/auth/register | Sin auth. { "nombre": "Cliente Prueba", "correo": "cliente{{$timestamp}}@test.com", "contrasena": "Clave12345" } | status 201 |
| 2 | 02 Login cliente (Auth) | POST {{baseUrl}}/auth/login | Sin auth. { "correo": "cliente@panaderia.com", "contrasena": "Cliente12345" }. Vars Post Response: tokenCliente = res.body.token | status 200 (+) expect(res.body.token).to.be.a("string") |
| 2B | 02B Login admin (Auth), petición de apoyo | POST {{baseUrl}}/auth/login | Sin auth. { "correo": "admin@panaderia.com", "contrasena": "Admin12345" }. Vars Post Response: tokenAdmin = res.body.token | status 200 |
| 3 | 03 Login clave incorrecta (Auth) | POST {{baseUrl}}/auth/login | Sin auth. { "correo": "cliente@panaderia.com", "contrasena": "incorrecta" } | status 401 |
| 4 | 04 Listar productos (Productos) | GET {{baseUrl}}/productos | Sin auth ni cuerpo | status 200 (+) expect(res.body).to.be.an("array") |
| 5 | 05 Producto inexistente (Productos) | GET {{baseUrl}}/productos/9999 | Sin auth ni cuerpo | status 404 |
| 6 | 06 Crear producto admin (Productos) | POST {{baseUrl}}/productos | Bearer {{tokenAdmin}}. { "nombre": "Pan de prueba", "descripcion": "Producto de prueba", "precio": 1500, "stock": 20, "categoria": "Panes", "imagen_url": "", "disponible": true }. Vars Post Response: productoId = res.body.id | status 201 |
| 7 | 07 Crear producto precio negativo (Productos) | POST {{baseUrl}}/productos | Bearer {{tokenAdmin}}. Mismo cuerpo del 6 pero con "precio": -100 | status 400 |
| 8 | 08 Crear producto sin token (Productos) | POST {{baseUrl}}/productos | Sin auth. Mismo cuerpo del 6 | status 401 |
| 9 | 09 Actualizar producto (Productos) | PUT {{baseUrl}}/productos/{{productoId}} | Bearer {{tokenAdmin}}. Mismo cuerpo del 6 con "precio": 1800 | status 200 |
| 10 | 10 Pedido sin stock (Pedidos) | POST {{baseUrl}}/pedidos | Bearer {{tokenCliente}}. { "items": [ { "producto_id": 1, "cantidad": 9999 } ] } | status 400 |
| 11 | 11 Pedido con stock (Pedidos) | POST {{baseUrl}}/pedidos | Bearer {{tokenCliente}}. { "items": [ { "producto_id": 1, "cantidad": 2 } ] } | status 201 |
| 12 | 12 Eliminar producto (Productos) | DELETE {{baseUrl}}/productos/{{productoId}} | Bearer {{tokenAdmin}} | status 200 |
| 13 | 13 Listar horarios (Horarios) | GET {{baseUrl}}/horarios | Sin auth ni cuerpo | status 200 (+) expect(res.body.length).to.equal(7) |
| 14 | 14 Reserva valida (Reservas) | POST {{baseUrl}}/reservas | Bearer {{tokenCliente}}. { "fecha": "2027-06-15", "hora": "10:00", "num_personas": 2, "notas": "" } | status 201 |
| 15 | 15 Reserva fuera de horario (Reservas) | POST {{baseUrl}}/reservas | Bearer {{tokenCliente}}. Igual que el 14 pero con "hora": "03:00" | status 400 |
| 16 | 16 Reserva sin token (Reservas) | POST {{baseUrl}}/reservas | Sin auth. Igual que el 14 | status 401 |

> **Detalles que evitan errores:** (1) La petición 1 usa {{$timestamp}} para que el correo sea distinto cada vez, porque el correo no se puede repetir; si Bruno no reconoce esa variable, cambiar el correo a mano en cada ejecución. (2) Las peticiones 10 y 11 usan el producto 1 del seed y no el creado en la 6, porque el producto de la 6 se elimina en la 12 y un producto que ya tiene pedidos no se puede eliminar. (3) La petición 14 usa una fecha futura; si ya se ejecutó muchas veces y el cupo se llenó, cambiar la fecha. (4) Para el video y las capturas, ejecutar siempre la colección completa en orden.

- Ejecutar toda la colección: clic derecho sobre Panaderia-API > Run (o el botón Runner). Presionar Run Collection. Resultado esperado: una lista con las 17 peticiones y todas las pruebas en verde. Tomar captura (en Windows: tecla Windows + Shift + S, seleccionar el área y guardar) y nombrarla qa/capturas/bruno-local.png.
- Hacer lo mismo con el ambiente aws cuando Leonardo entregue la URL: cambiar el ambiente en el desplegable, ejecutar de nuevo y guardar qa/capturas/bruno-aws.png.
- Exportar a formato Postman por si el docente no acepta Bruno: clic derecho sobre la colección > Export Collection > elegir Postman Collection > guardar como qa/Panaderia-API.postman_collection.json. Además, preguntar al profesor si acepta Bruno en lugar de Postman.
- Subir en dos Pull Requests: feat/coleccion-bruno-1 con las peticiones 1 a 9 (Bloque 2) y feat/coleccion-bruno-2 con las peticiones 10 a 16, el export y las capturas (Bloque 3).

**Paso 8. Construir la matriz de casos de prueba (Bloque 3 y 4)**

- Abrir Excel (o Google Sheets) y crear el archivo qa/matriz-casos.xlsx con una hoja que tenga estas columnas, en este orden: ID, Tipo, Descripción, Entrada, Resultado esperado, Resultado obtenido, Estado, Evidencia.
- Llenar una fila por prueba, usando estos IDs: API-01 a API-16 (las peticiones de Bruno, más API-02B), PA-01 a PA-06 (automatizadas, secciones 6.5) y PF-01 a PF-08 (funcionales, sección 6.4). Son 31 filas. La descripción, la entrada y el resultado esperado se copian de las tablas de este documento.
- Columna Tipo: API, Unitaria, Integración o Funcional. Columna Estado: Pasó o Falló. Columna Evidencia: el nombre del archivo de la captura, por ejemplo API-05.png.
- Cada vez que alguien ejecute una prueba, pedirle el resultado real y escribirlo en Resultado obtenido. Si una prueba falla, no esconderla: anotar Falló, abrir un issue para corregirla y, al arreglarla, volver a probar y actualizar la fila.
- Guardar todas las capturas en la carpeta qa/capturas/ con el ID de la prueba como nombre. En Windows la captura se hace con Windows + Shift + S; se pega en Paint o se guarda desde el recorte.
- Para el informe, copiar la tabla de Excel dentro del Word (sección 6 del informe) y agregar debajo las capturas más importantes.

**Paso 9. Preparar el informe en Word (Bloque 1 y 2)**

- Crear un documento de Word llamado Informe-ACA.docx y guardarlo en docs/. Escribir los ocho títulos exactos de la sección 9 de este documento, cada uno con el estilo Título 1 (pestaña Inicio > Estilos).
- Portada: título del proyecto web, integrantes, número de ficha (preguntar el número al grupo y anotarlo), programa académico (Ingeniería de Sistemas), asignatura (Ingeniería Web) y docente (Pedro Daniel Ospina Arias). Agregar el logo de la CUN si lo tienen.
- Sección 2: pegar el planteamiento del problema, la justificación y los objetivos de la sección 9.1 de este documento, cambiando [nombre de la panadería] por el nombre real. Agregar debajo las tablas de requerimientos funcionales y no funcionales de la sección 2.
- Dejar los demás títulos vacíos con una línea que diga quién escribe esa parte, para que cada compañero sepa dónde pegar su texto.

**Paso 10. Armar el informe final en PDF (Bloque 4)**

- En la primera hora del Bloque 4 pedir a cada compañero su texto y sus capturas por el grupo (Caren: sección 4 frontend; Cristian: MER y sección 4 backend; Leonardo: diagrama, stack y sección 5; cada uno un párrafo de conclusiones).
- Pegar cada parte en el título que le corresponde. Para insertar una imagen: Insertar > Imágenes > Este dispositivo. Ajustar el ancho a unos 15 cm y escribir debajo una leyenda, por ejemplo Figura 3. Vista de menú en móvil.
- Sección 3: incluir el diagrama de arquitectura, el MER, el stack y la matriz de roles con enlaces a commits (en GitHub: pestaña Commits o Insights > Contributors, copiar los enlaces).
- Sección 7: escribir tres enlaces completos: el repositorio, el sitio o recurso en la nube (la URL pública de AWS) y el video de YouTube. Para volverlos enlaces activos: seleccionar el texto, presionar Ctrl+K, pegar la URL y Aceptar.
- Revisar redacción y ortografía. Exportar a PDF: Archivo > Guardar como > en Tipo elegir PDF (o Archivo > Exportar > Crear documento PDF/XPS). Nombre sugerido: Informe-ACA-Ingenieria-Web.pdf.
- Abrir el PDF resultante y hacer clic en cada enlace para comprobar que abre. Probar el enlace del video y del repositorio en una ventana de incógnito (Ctrl+Shift+N en Chrome).
- Pedir a Caren, Cristian y Leonardo que lo revisen antes de entregarlo en la plataforma institucional.

**Paso 11. Coordinar y grabar el video (Bloque 4)**

- Agendar el ensayo y la grabación con los cuatro. Crear una reunión de Zoom (o Teams) y enviar el enlace por el grupo. Todos entran con la cámara encendida y el micrófono probado.
- Antes de grabar, en Zoom abrir Configuración > Grabación y marcar la opción que graba la vista de galería junto con la pantalla compartida (en inglés suele llamarse Record gallery view with shared screen; el nombre puede variar según la versión). Sin esa opción, el video solo muestra a quien está hablando y no se cumple que los cuatro aparezcan en cámara.
- Leer el guion de la sección 8 de este documento. Ensayar una vez completo con cronómetro (el del celular). Debe quedar entre 4:30 y 5:00 minutos; el máximo es 5:00.
- Para grabar: en la reunión presionar Grabar (Record) > Grabar en este equipo. Yurany abre el video con las cuatro cámaras visibles y, cuando le toca a cada uno, esa persona presiona Compartir pantalla (botón verde) > elige la ventana o pantalla > Compartir. Al terminar, presionar Finalizar reunión: Zoom convierte la grabación a un archivo .mp4 y abre la carpeta donde queda (normalmente Documentos/Zoom).
- Máximo dos intentos. Ver el video resultante: ¿se ven los cuatro? ¿se oye bien? ¿dura 5:00 o menos? Si algo falla, repetir una vez más y listo.
- Subir a YouTube: entrar a studio.youtube.com con una cuenta de Google. Presionar el botón Crear (arriba a la derecha) > Subir videos > Seleccionar archivos y elegir el .mp4. Título: ACA Ingeniería Web - NOMBRE DE LA PANADERÍA - CUN. En Audiencia marcar No, no es contenido para niños. Presionar Siguiente tres veces hasta Visibilidad. Elegir No listado (o Público) y presionar Guardar o Publicar.
- Copiar el enlace que muestra YouTube. Abrirlo en una ventana de incógnito sin haber iniciado sesión: si reproduce, el acceso es correcto. Si dice que el video no está disponible, esperar unos minutos a que termine de procesarse y volver a probar.
- Pegar el enlace en la sección 7 del informe y en el README del repositorio.

**Paso 12. Verificación final**

- Usar la lista de verificación de la sección 10 de este documento. Marcar cada casilla solo cuando la persona responsable confirme y se haya visto con los propios ojos.
- Revisar en el repositorio (Insights > Contributors) que los cuatro aparezcan con commits y que cada uno tenga al menos 8 commits y 2 Pull Requests propios. Si a alguien le falta, avisarle con tiempo para que haga commits pequeños y reales (por ejemplo mejorar el README o agregar comentarios útiles), no commits vacíos.

#### Entregables

- Repositorio configurado (carpetas, protección de main, tablero de GitHub Projects, issues).
- Colección Bruno en qa/ con 16 peticiones más la de apoyo, aserciones, ambientes local y aws, y el export en formato Postman.
- Matriz de casos de prueba con las capturas.
- Informe final en PDF con enlaces activos y verificados.
- Video subido a YouTube y probado en ventana de incógnito.

#### Evidencia de commits (para el 10% de trabajo colaborativo)

- Commits sugeridos para llegar a 8 repartidos en el día: estructura inicial, README, matriz de roles, colección Bruno parte 1, colección Bruno parte 2, export Postman y capturas, matriz de casos, informe en docs/.
- Pull Requests propios: docs/readme, feat/coleccion-bruno-1, feat/coleccion-bruno-2 y docs/matriz-casos.
- Revisar y aprobar los Pull Requests de los demás (queda como evidencia de review).

### Caren — Frontend (React + Vite + Tailwind)

**Objetivo:** construir la interfaz web responsiva con 7 vistas conectadas a la API del backend (menú, pedidos, horarios y reservas). Mientras el backend no esté listo, se trabaja con datos de prueba (mock) que tienen exactamente la misma forma que las respuestas de la API (ver los acuerdos técnicos).

#### Pasos a seguir

**Paso 1. Crear el proyecto (Bloque 1)**

- Clonar el repositorio si todavía no lo hiciste (Guía común, Paso D) y crear la rama: git checkout -b feat/frontend-base.
- Entrar a la carpeta del frontend: cd frontend.
- Crear el proyecto de Vite dentro de esa carpeta:

  ```bash
  npm create vite@latest . -- --template react
  ```

- Si pregunta Ok to proceed, escribir y y Enter. Como la carpeta tiene el archivo .gitkeep no está vacía y Vite pregunta qué hacer: elegir Ignore files and continue (con las flechas y Enter). Si pregunta por una opción experimental (rolldown) o si quiere instalar y ejecutar ahora, elegir No.
- Instalar las dependencias base y las que usaremos:

  ```bash
  npm install
  npm install react-router-dom axios
  ```

- Instalar Tailwind CSS. Abrir la guía oficial (tailwindcss.com/docs/installation/using-vite) y seguirla, porque los pasos pueden cambiar. A la fecha de este documento son tres cosas:

  ```bash
  npm install tailwindcss @tailwindcss/vite
  ```

  - En vite.config.js agregar arriba la línea import tailwindcss from '@tailwindcss/vite' y dentro de plugins dejar plugins: [react(), tailwindcss()].
  - Abrir src/index.css, borrar todo su contenido y dejar solamente la línea @import "tailwindcss"; .
- Probar que todo funciona: en src/App.jsx reemplazar el contenido por un título de prueba con clases de Tailwind y arrancar el servidor de desarrollo:

  ```jsx
  export default function App() {
    return <h1 className="text-3xl font-bold text-red-600 p-6">Hola panadería</h1>;
  }
  npm run dev
  ```

- Abrir en el navegador la dirección que muestra la terminal (normalmente http://localhost:5173). Resultado esperado: el texto Hola panadería grande, en negrita y rojo. Si se ve pequeño y negro, Tailwind no quedó bien instalado: revisar los dos cambios anteriores.
- Limpiar la plantilla: borrar src/App.css y la carpeta src/assets de ejemplo (y el import que las usaba en App.jsx o main.jsx).
- Crear la estructura de carpetas dentro de frontend/src:

  ```bash
  mkdir src/pages src/components src/services src/context
  ```

  - pages: una vista por archivo (Inicio.jsx, Menu.jsx, ProductoDetalle.jsx, Login.jsx, Pedidos.jsx, Reservas.jsx, Horarios.jsx, Admin.jsx).
  - components: piezas reutilizables (Navbar.jsx, ProductCard.jsx, RutaPrivada.jsx, RutaAdmin.jsx, Mensaje.jsx).
  - services: funciones que llaman a la API (api.js, authService.js, productosService.js, pedidosService.js, horariosService.js, reservasService.js, mock.js).
  - context: la sesión del usuario (AuthContext.jsx) y el carrito (CartContext.jsx).
- Crear el archivo frontend/.env (no se sube a GitHub) con este contenido, y una copia llamada frontend/.env.example con lo mismo:

  ```env
  VITE_API_URL=http://localhost:3000/api
  VITE_USE_MOCK=true
  ```

- Reglas de las variables en Vite: deben empezar por `VITE_` y se leen con `import.meta.env.VITE_API_URL`. Cada vez que cambies el .env hay que detener el servidor (Ctrl+C) y volver a ejecutar npm run dev. Comprobar con git status que .env NO aparece en la lista (si aparece, avisar a Yurany).
- Subir: git add . ; git commit -m "feat: proyecto base con Vite, Tailwind y estructura" ; git push -u origin feat/frontend-base ; abrir el Pull Request y pedir revisión.

**Paso 2. Rutas, barra de navegación y datos de prueba (Bloque 1 y 2)**

- Crear la rama feat/rutas-y-navbar. En src/main.jsx envolver la aplicación con el enrutador:

  ```jsx
  import { BrowserRouter } from 'react-router-dom';
  // ...
  <BrowserRouter><App /></BrowserRouter>
  ```

- En src/App.jsx definir las rutas (cada vista se va creando en los pasos siguientes; mientras tanto puede ser un componente con solo un título):

  ```jsx
  import { Routes, Route } from 'react-router-dom';
  <Routes>
    <Route path="/" element={<Inicio />} />
    <Route path="/menu" element={<Menu />} />
    <Route path="/menu/:id" element={<ProductoDetalle />} />
    <Route path="/login" element={<Login />} />
    <Route path="/horarios" element={<Horarios />} />
    <Route path="/pedidos" element={<RutaPrivada><Pedidos /></RutaPrivada>} />
    <Route path="/reservas" element={<RutaPrivada><Reservas /></RutaPrivada>} />
    <Route path="/admin" element={<RutaAdmin><Admin /></RutaAdmin>} />
  </Routes>
  ```

- Crear components/Navbar.jsx con los enlaces Inicio, Menú, Horarios, Reservas, Mis pedidos y Entrar o Salir (según haya sesión), usando Link de react-router-dom. Hacerlo responsivo: en pantallas grandes los enlaces en fila (clases hidden md:flex) y en celular un botón de tres rayitas (md:hidden) que abre y cierra la lista con un useState.
- Crear services/mock.js con datos de prueba que copian la forma real de la API: un arreglo de 6 productos con id, nombre, descripcion, precio, stock, categoria, imagen_url y disponible; un arreglo de 7 horarios con dia_semana de 0 a 6; y pedidos y reservas de ejemplo. Cada función de services devuelve estos datos cuando import.meta.env.VITE_USE_MOCK === 'true' y llama a la API real cuando no.
- Subir con git add ., git commit -m "feat: rutas, navbar responsivo y datos de prueba", git push -u origin feat/rutas-y-navbar y abrir el Pull Request.

**Paso 3. Maquetar las 7 vistas (Bloque 1 a 3), un Pull Request por vista**

Para cada vista: crear su rama (git checkout -b feat/nombre), construirla con los datos de prueba, revisarla en tres tamaños y subirla. Con Tailwind, lo que se escribe sin prefijo vale para celular y los prefijos md: (tableta) y lg: (escritorio) lo ajustan para pantallas más grandes; por ejemplo grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 muestra una columna en celular, dos en tableta y tres en escritorio.

- **Vista 1, Inicio (feat/inicio):** título y frase de la panadería, dos botones grandes (Ver menú y Reservar), un resumen de los horarios de atención (tarjetas con el día y la hora, tomadas de GET /horarios) y tres accesos con íconos o imágenes a Menú, Pedidos y Reservas. Usar section, header, main y footer en vez de solo div, porque la rúbrica pide estructura semántica.
- **Vista 2, Menú y detalle (feat/menu):** en Menu.jsx guardar con useState la lista de productos, la categoría elegida y el texto de búsqueda. Con useEffect cargar GET /menu al abrir la página. Mostrar botones de categoría (Todas y una por cada clave que devuelva /menu) y un campo de búsqueda; filtrar con productos.filter(p => p.nombre.toLowerCase().includes(busqueda.toLowerCase())). Cada producto se muestra con un componente ProductCard (imagen, nombre, precio, etiqueta Agotado si disponible es false o stock es 0). Al hacer clic en una tarjeta se navega a /menu/:id. En ProductoDetalle.jsx leer el id con useParams, pedir GET /productos/:id y mostrar descripción, precio y stock, con el botón Agregar al pedido (guarda el producto en el carrito del CartContext; deshabilitado si está agotado).
- **Vista 3, Login y Registro (feat/login):** una sola página con dos pestañas (Iniciar sesión y Crear cuenta). Validar en el cliente antes de enviar y mostrar el error en rojo debajo de cada campo: campos obligatorios; correo con formato válido usando la expresión /^[^\s@]+@[^\s@]+\.[^\s@]+$/ ; contraseña de mínimo 8 caracteres (en el registro). Si hay errores NO se llama a la API (eso es lo que prueban PF-01 y PF-02). Al iniciar sesión bien, guardar el token y el usuario en AuthContext y en localStorage, y navegar a / (o a /admin si el rol es admin).
- **Vista 4, Mis pedidos (feat/pedidos):** arriba, el carrito (lista de productos agregados con botones + y - para la cantidad, y el total calculado solo para mostrar) con el botón Confirmar pedido que envía POST /pedidos con { items: [ { producto_id, cantidad } ] } y vacía el carrito. Abajo, el historial de GET /pedidos con fecha, total y el estado en una etiqueta de color (pendiente amarillo, preparando azul, entregado verde, cancelado gris) y un botón Cancelar si el estado es pendiente (DELETE /pedidos/:id). Si la API responde 400 por falta de stock, mostrar el mensaje que viene en la respuesta (prueba PF-05).
- **Vista 5, Reservas (feat/reservas):** formulario con fecha, hora, número de personas y notas. En el campo de fecha usar el atributo min con la fecha de hoy para bloquear días pasados y validar también en JavaScript (prueba PF-03). Para obtener la fecha de hoy en hora local de Colombia (y no en hora UTC, que cambia de día a las 7 p. m.) usar: `new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().split('T')[0]`. Al elegir una fecha llamar GET /reservas/disponibilidad?fecha=... y mostrar solo las franjas con cupos_libres mayor a 0 como botones o en una lista desplegable. Número de personas de 1 a 10. Al enviar, POST /reservas; si la API responde 400 (fuera de horario o sin cupo) mostrar su mensaje (prueba PF-04). Debajo, la lista Mis reservas (GET /reservas) con botón Cancelar (DELETE /reservas/:id).
- **Vista 6, Horarios (feat/horarios):** una tabla con día, apertura, cierre y cupo, tomada de GET /horarios. Para mostrar el nombre del día usar un arreglo ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'] y buscar con dia_semana como índice. Envolver la tabla en un div con la clase overflow-x-auto para que en celular se pueda deslizar sin romper el diseño.
- **Vista 7, Panel de administrador (feat/panel-admin):** solo visible para el rol admin. Cuatro pestañas: Productos (tabla con botones Editar y Eliminar, y un formulario para crear o editar con validación; Eliminar pide confirmación con window.confirm), Pedidos (lista de todos con un desplegable para cambiar el estado, que llama a PATCH /pedidos/:id/estado), Reservas (botones Confirmar y Rechazar que llaman a PATCH /reservas/:id/estado con confirmada o cancelada) y Horarios (campos de apertura, cierre y cupo con PUT /horarios/:id).
- Después de cada vista: guardar, probar en el navegador, y subir con git add ., git commit -m "feat: vista de menu", git push -u origin feat/menu y abrir el Pull Request (Guía común, Paso E).

**Paso 4. Conectar con la API real (Bloque 2 y 3)**

- Crear la rama feat/conexion-api. Crear src/services/api.js con un cliente de Axios que agrega el token a todas las peticiones:

  ```javascript
  import axios from 'axios';

  const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

  api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  export default api;
  ```

- En cada archivo de services escribir una función por endpoint (ver la tabla de endpoints de la sección 6.2). Ejemplo de productosService.js: export const getProductos = () => api.get('/productos'); y export const crearProducto = (datos) => api.post('/productos', datos);
- Crear una función mensajeError(err) que devuelva el texto para mostrar: si hay err.response, usar err.response.data.mensaje; si no hay respuesta (el servidor está apagado), devolver No se pudo conectar con el servidor. Si el código es 401, borrar la sesión y navegar a /login. Si es 403, mostrar No tienes permiso para esta acción. Si es 404, No se encontró lo que buscas. Mostrar siempre estos mensajes en pantalla y no solo en la consola.
- En cada vista agregar tres estados: cargando (mostrar Cargando...), error (mostrar el mensaje en rojo) y datos.
- Crear AuthContext.jsx con usuario, token, iniciarSesion y cerrarSesion, que guarde y lea de localStorage para que la sesión sobreviva a recargar la página. Crear RutaPrivada.jsx (si no hay sesión redirige a /login con `<Navigate to="/login" />`) y RutaAdmin.jsx (si el rol no es admin redirige a /; esto es lo que prueba PF-07).
- Cuando Cristian y Leonardo avisen que la API local está lista: en frontend/.env cambiar VITE_USE_MOCK=false, reiniciar npm run dev y probar el flujo completo: registrarse, iniciar sesión, ver menú, hacer pedido, reservar.
- Si en la consola del navegador (F12 > pestaña Console) aparece un error que menciona CORS, no es culpa del frontend: avisar a Cristian para que confirme que la variable CORS_ORIGIN del backend incluye http://localhost:5173.

**Paso 5. Pruebas funcionales PF-01 a PF-08 y capturas (Bloque 3 y 4)**

- Para cada prueba: ejecutarla, tomar la captura (Windows + Shift + S), guardarla con el ID en una carpeta compartida o en qa/capturas/ (PF-01.png, PF-02.png...) y pasarle a Yurany el resultado obtenido.
- **PF-01 Login con correo inválido:** en Login escribir abc sin arroba y una contraseña. Resultado esperado: aparece el error de correo en rojo y en la pestaña Network de F12 no se ve ninguna petición nueva. Captura mostrando el error.
- **PF-02 Registro con contraseña corta:** crear cuenta con contraseña de 4 caracteres. Resultado esperado: mensaje de mínimo 8 caracteres y no se envía.
- **PF-03 Reserva con fecha pasada:** intentar elegir o escribir una fecha de ayer. Resultado esperado: el calendario no deja elegirla o el formulario muestra el error y no envía.
- **PF-04 Reserva fuera de horario o sin cupo:** forzar una hora fuera de horario (por ejemplo con el ambiente de prueba) o llenar el cupo de una franja y reservar de nuevo. Resultado esperado: se muestra el mensaje que devuelve la API con código 400.
- **PF-05 Pedido con cantidad mayor al stock:** agregar un producto con una cantidad enorme (por ejemplo 9999) y confirmar. Resultado esperado: mensaje de stock insuficiente.
- **PF-06 Vistas en 375, 768 y 1280 px:** abrir el sitio, presionar F12, presionar el ícono de celular y tableta (Toggle device toolbar, o Ctrl+Shift+M). En la barra de arriba elegir Responsive y escribir el ancho 375 y presionar Enter. Recorrer inicio, menú, reservas y panel; no debe haber desplazamiento horizontal ni textos cortados, y el menú debe mostrar el botón de tres rayas. Para la captura completa: Ctrl+Shift+P dentro de F12, escribir screenshot y elegir Capture full size screenshot. Repetir con 768 y con 1280. Guardar PF-06-375.png, PF-06-768.png y PF-06-1280.png.
- **PF-07 Cliente intenta abrir el panel de administrador:** iniciar sesión con cliente@panaderia.com y escribir en la barra de direcciones http://localhost:5173/admin. Resultado esperado: te redirige a inicio o muestra acceso denegado.
- **PF-08 Frontend consume la API en AWS (con Leonardo):** cuando Leonardo dé la URL pública, cambiar VITE_API_URL a http://IP_PUBLICA:3000/api, poner VITE_USE_MOCK=false y reiniciar npm run dev. Abrir el menú, presionar F12, pestaña Network, filtrar por Fetch/XHR, recargar con F5, hacer clic en la petición menu y fijarse en la sección Headers: Request URL debe mostrar la dirección de AWS y Status Code debe ser 200. Tomar una captura que muestre ambas cosas junto con el menú cargado.

**Paso 6. Construir el sitio y despliegue del frontend (Bloque 4, con Leonardo)**

- Generar la versión final: en frontend/ ejecutar npm run build. Crea la carpeta dist con los archivos listos. Probarla con npm run preview. Resultado esperado: el build termina sin errores (esto también lo comprueba GitHub Actions en cada Pull Request).
- Si Leonardo decide publicar el frontend en la nube, el plan recomendado es S3 como sitio estático (sus pasos están en la sección de Leonardo). Con S3 el sitio queda en http y puede llamar a la API en http. No usar AWS Amplify ni otro hosting con https mientras la API siga en http, porque el navegador bloquea las llamadas de una página https a una API http (error mixed content).
- Antes de hacer el build para la nube, poner en frontend/.env la URL pública del backend: VITE_API_URL=http://IP_PUBLICA:3000/api y VITE_USE_MOCK=false.

#### Entregables

- Código fuente del frontend en el repositorio (carpeta frontend/).
- 7 vistas funcionales conectadas a la API.
- Capturas del diseño responsivo (3 tamaños) y de las pruebas PF-01 a PF-08.
- Texto para el informe, sección 4 (módulos frontend): una descripción corta de cada vista, las tecnologías, las validaciones en el cliente y cómo se hizo responsivo, con las capturas.

#### Evidencia de commits (para el 10% de trabajo colaborativo)

- Un Pull Request por vista (por ejemplo feat/menu, feat/login, feat/panel-admin) más feat/frontend-base y feat/conexion-api.
- Commits frecuentes con mensajes claros, mínimo 8 en total.

### Cristian — Backend + Base de datos + Definición REST

**Objetivo:** diseñar la base de datos y construir la API REST de productos, menú, pedidos y horarios, con validaciones, códigos HTTP correctos y documentación Swagger. La autenticación y las reservas las hace Leonardo; Cristian usa sus middlewares.

#### Pasos a seguir

**Paso 1. Instalar PostgreSQL y crear la base de datos (Bloque 1)**

- **Opción A, con Docker (recomendada):** instalar Docker Desktop (docker.com/products/docker-desktop), abrirlo y esperar a que diga Engine running. Luego en la terminal:

  ```bash
  docker run --name panaderia-db -e POSTGRES_PASSWORD=postgres123 -e POSTGRES_DB=panaderia -p 5432:5432 -d postgres:16
  docker ps
  ```

  - Resultado esperado: docker ps muestra un contenedor panaderia-db con estado Up. La base de datos panaderia ya existe. Si Docker Desktop no arranca (virtualización desactivada), usar la opción B.
- **Opción B, instalación local:** descargar el instalador de PostgreSQL desde postgresql.org/download, ejecutarlo y dejar los componentes por defecto (incluye pgAdmin). Anotar la contraseña que le pongas al usuario postgres y dejar el puerto 5432. Abrir pgAdmin, clic derecho sobre Databases > Create > Database, en Database escribir panaderia y Save.
- **Para ver las tablas** durante el desarrollo (y en el video): instalar DBeaver (dbeaver.io) y crear una conexión nueva: Database > New Database Connection > PostgreSQL > Host localhost, Port 5432, Database panaderia, Username postgres, Password la que pusiste > Test Connection > Finish. También sirve pgAdmin.

**Paso 2. Diseñar el MER (Bloque 1)**

- Entrar a app.diagrams.net (draw.io) y elegir Device para guardar en el computador, o Create new diagram > Blank. Armar seis rectángulos, uno por tabla, con el nombre arriba y los campos abajo (usar la forma Entity de la lista de formas, o una tabla simple). Marcar PK en las llaves primarias y FK en las foráneas.
- Tablas y campos: ver la sección 6.1 de este documento. Relaciones con pie de gallo (clic en la flecha > en Line elegir los extremos ER One to many): usuarios 1 a N pedidos; pedidos 1 a N detalle_pedido; productos 1 a N detalle_pedido; usuarios 1 a N reservas. La tabla horarios no tiene llave foránea: se consulta por día para validar las reservas (aclararlo con una nota).
- Exportar: Archivo > Exportar como > PNG, con zoom 200% y la casilla Include a copy of my diagram marcada. Guardar como docs/MER.png. Guardar también el archivo editable docs/MER.drawio.

**Paso 3. Scripts de la base de datos (Bloque 1)**

- Crear la rama feat/db-schema y el archivo backend/db/schema.sql con este contenido (cada campo ya lleva sus restricciones para que la base también proteja los datos):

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

- Crear backend/db/seed.sql con los productos y los horarios. Los usuarios necesitan contraseñas cifradas, así que se generan primero (ver siguiente viñeta). Productos y horarios:

  ```sql
  INSERT INTO productos (nombre, descripcion, precio, stock, categoria, imagen_url, disponible) VALUES
  ('Pan de bono', 'Pan de bono recién horneado', 1500, 50, 'Panes', '', true),
  ('Croissant', 'Croissant de mantequilla', 3500, 30, 'Panes', '', true),
  ('Pastel de pollo', 'Hojaldre relleno de pollo', 4500, 20, 'Salados', '', true),
  ('Torta de chocolate', 'Porción de torta de chocolate', 7000, 15, 'Postres', '', true),
  ('Café americano', 'Café recién hecho', 3000, 100, 'Bebidas', '', true),
  ('Jugo de naranja', 'Jugo natural', 4000, 40, 'Bebidas', '', true);

  INSERT INTO horarios (dia_semana, hora_apertura, hora_cierre, cupo_por_franja, activo) VALUES
  (0, '08:00', '14:00', 20, true),
  (1, '07:00', '19:00', 20, true),
  (2, '07:00', '19:00', 20, true),
  (3, '07:00', '19:00', 20, true),
  (4, '07:00', '19:00', 20, true),
  (5, '07:00', '19:00', 20, true),
  (6, '08:00', '17:00', 20, true);
  ```

- Para los usuarios de demostración, primero instalar bcrypt en el backend (Paso 4) y luego generar cada hash con este comando (se ejecuta una vez por contraseña dentro de la carpeta backend):

  ```bash
  node -e "console.log(require('bcrypt').hashSync('Admin12345', 10))"
  node -e "console.log(require('bcrypt').hashSync('Cliente12345', 10))"
  ```

- Cada comando imprime un texto largo que empieza por $2b$10$. Copiarlo y pegarlo en seed.sql, al principio del archivo (los usuarios van primero):

  ```sql
  INSERT INTO usuarios (nombre, correo, contrasena, rol) VALUES
  ('Administrador', 'admin@panaderia.com', 'PEGAR_AQUI_EL_HASH_DE_Admin12345', 'admin'),
  ('Cliente Demo', 'cliente@panaderia.com', 'PEGAR_AQUI_EL_HASH_DE_Cliente12345', 'cliente');
  ```

- Ejecutar los scripts. Con Docker (desde la raíz del repositorio): docker exec -i panaderia-db psql -U postgres -d panaderia < backend/db/schema.sql y luego lo mismo con seed.sql. Con instalación local: abrir pgAdmin, clic derecho sobre la base panaderia > Query Tool, abrir el archivo con el ícono de carpeta, presionar el botón de ejecutar (F5), y repetir con seed.sql.
- Verificar: en DBeaver o pgAdmin ejecutar `SELECT * FROM productos;` y `SELECT * FROM horarios;` Resultado esperado: 6 productos y 7 horarios. Subir con el Pull Request feat/db-schema (schema.sql, seed.sql y docs/MER.png).

**Paso 4. Crear el proyecto del backend (Bloque 1 y 2)**

- Crear la rama feat/backend-base, entrar a la carpeta (cd backend) e inicializar el proyecto:

  ```bash
  npm init -y
  npm install express pg cors dotenv bcrypt jsonwebtoken swagger-ui-express swagger-jsdoc
  npm install -D jest supertest nodemon
  ```

- Abrir package.json y reemplazar la sección scripts por:

  ```json
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js",
    "test": "jest"
  }
  ```

- Crear las carpetas con la arquitectura por capas: mkdir -p src/config src/routes src/controllers src/services src/repositories src/middlewares src/utils tests. La idea de cada capa: la ruta recibe la petición, el controlador la lee y responde, el servicio contiene la lógica de negocio (validar, calcular), y el repositorio es el único que escribe SQL.
- Crear backend/.env (no se sube) y backend/.env.example (se sube, sin secretos reales):

  ```env
  PORT=3000
  DATABASE_URL=postgres://postgres:postgres123@localhost:5432/panaderia
  JWT_SECRET=cambia-esto-por-una-cadena-larga
  CORS_ORIGIN=http://localhost:5173
  ```

- Crear src/config/db.js (conexión a PostgreSQL):

  ```javascript
  const { Pool } = require('pg');
  require('dotenv').config();

  const pool = new Pool({ connectionString: process.env.DATABASE_URL });

  module.exports = pool;
  ```

- Crear src/utils/AppError.js (un error con código HTTP) y src/middlewares/errorHandler.js (el middleware global):

  ```javascript
  // src/utils/AppError.js
  class AppError extends Error {
    constructor(status, mensaje) {
      super(mensaje);
      this.status = status;
    }
  }
  module.exports = AppError;
  // src/middlewares/errorHandler.js
  const titulos = {
    400: 'Solicitud inválida', 401: 'No autorizado', 403: 'Acceso prohibido',
    404: 'No encontrado', 500: 'Error interno',
  };

  module.exports = (err, req, res, next) => {
    const status = err.status || 500;
    if (status === 500) console.error(err);
    res.status(status).json({
      error: titulos[status] || 'Error',
      mensaje: status === 500 ? 'Ocurrió un error inesperado en el servidor' : err.message,
    });
  };
  ```

- Crear src/app.js (la aplicación, sin arrancar el servidor, para poder probarla con Supertest) y src/server.js (que la arranca):

  ```javascript
  // src/app.js
  const express = require('express');
  const cors = require('cors');
  require('dotenv').config();
  const AppError = require('./utils/AppError');

  const app = express();
  app.use(cors({ origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : '*' }));
  app.use(express.json());

  app.get('/api/salud', (req, res) => res.json({ ok: true }));

  // Cada integrante agrega SOLO su línea de rutas aquí:
  // app.use('/api/productos', require('./routes/productos'));

  app.use((req, res, next) => next(new AppError(404, 'Ruta no encontrada')));
  app.use(require('./middlewares/errorHandler')); // siempre al final

  module.exports = app;
  // src/server.js
  const app = require('./app');
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`API escuchando en el puerto ${PORT}`));
  ```

- Arrancar con npm run dev y abrir en el navegador http://localhost:3000/api/salud. Resultado esperado: {"ok":true}. Subir como feat/backend-base y avisar a Leonardo y a Caren que ya pueden hacer git pull.
- Nota sobre errores asíncronos: con Express 5 (el que instala npm hoy) un error lanzado dentro de una función async llega solo al middleware de errores. Si la versión instalada es Express 4 (se ve en package.json), cada controlador debe usar try/catch y llamar a next(err).

**Paso 5. CRUD de Productos (Bloque 2)**

- Crear la rama feat/productos-crud. Hacer los cinco endpoints recorriendo las capas. Patrón de ejemplo para listar:

  ```javascript
  // repositories/productosRepository.js
  const pool = require('../config/db');
  exports.listar = async () => (await pool.query('SELECT * FROM productos ORDER BY id')).rows;
  exports.buscarPorId = async (id) =>
    (await pool.query('SELECT * FROM productos WHERE id = $1', [id])).rows[0];
  // controllers/productosController.js
  const repo = require('../repositories/productosRepository');
  const AppError = require('../utils/AppError');

  exports.listar = async (req, res) => res.json(await repo.listar());

  exports.obtener = async (req, res) => {
    const producto = await repo.buscarPorId(req.params.id);
    if (!producto) throw new AppError(404, 'El producto no existe');
    res.json(producto);
  };
  ```

- Rutas en routes/productos.js. GET / y GET /:id son públicas. POST, PUT y DELETE usan los middlewares de Leonardo (verificarToken y soloAdmin). Mientras Leonardo no entregue sus middlewares (hora 1:30), dejar las rutas sin protección y agregarla en cuanto haga merge:

  ```javascript
  const router = require('express').Router();
  const ctrl = require('../controllers/productosController');
  const { verificarToken, soloAdmin } = require('../middlewares/auth');

  router.get('/', ctrl.listar);
  router.get('/:id', ctrl.obtener);
  router.post('/', verificarToken, soloAdmin, ctrl.crear);
  router.put('/:id', verificarToken, soloAdmin, ctrl.actualizar);
  router.delete('/:id', verificarToken, soloAdmin, ctrl.eliminar);

  module.exports = router;
  ```

- Registrar la ruta en src/app.js agregando solo la línea app.use('/api/productos', require('./routes/productos')); en el lugar marcado.
- Validar los datos en el servicio antes de guardar. Si hay errores, lanzar AppError(400, ...) con todos los mensajes juntos:

  ```javascript
  function validarProducto(d) {
    const errores = [];
    if (!d.nombre || !String(d.nombre).trim()) errores.push('El nombre es obligatorio');
    if (typeof d.precio !== 'number' || d.precio <= 0) errores.push('El precio debe ser mayor a 0');
    if (!Number.isInteger(d.stock) || d.stock < 0) errores.push('El stock debe ser un entero mayor o igual a 0');
    if (!d.categoria) errores.push('La categoría es obligatoria');
    return errores;
  }
  ```

- Códigos que debe devolver cada endpoint: GET lista 200; GET por id 200 o 404; POST 201 con el producto creado (incluyendo su id) o 400 si los datos son inválidos; PUT 200 o 400 o 404; DELETE 200 (con un mensaje) o 404. Si el producto ya aparece en algún pedido, la base impide borrarlo: capturar ese error y responder 400 con el mensaje No se puede eliminar un producto con pedidos; márcalo como no disponible.
- Probar a mano cada endpoint antes de subir: abrir Bruno o el navegador y confirmar los códigos. Subir con el Pull Request feat/productos-crud.

**Paso 6. Pedidos y su detalle (Bloque 2 y 3)**

- Crear la rama feat/pedidos. Separar la lógica en funciones puras dentro de services/pedidoService.js para poder probarlas sin base de datos (es lo que usan las pruebas PA-01 y PA-02):

  ```javascript
  const AppError = require('../utils/AppError');

  function calcularTotal(items) {
    return items.reduce((suma, i) => suma + i.precio * i.cantidad, 0);
  }

  function validarStock(producto, cantidad) {
    if (cantidad > producto.stock) {
      throw new AppError(400, `Stock insuficiente de ${producto.nombre}: quedan ${producto.stock}`);
    }
  }

  module.exports = { calcularTotal, validarStock };
  ```

- POST /api/pedidos (cliente con sesión): leer req.usuario.id (que deja el middleware de Leonardo), validar que items sea un arreglo no vacío y que cada cantidad sea un entero mayor a 0. Todo el proceso va dentro de una transacción para que o se guarda todo o no se guarda nada:

  ```javascript
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const detalles = [];
    for (const item of items) {
      const { rows } = await client.query(
        'SELECT id, nombre, precio, stock, disponible FROM productos WHERE id = $1 FOR UPDATE',
        [item.producto_id]
      );
      const producto = rows[0];
      if (!producto || !producto.disponible) throw new AppError(404, 'Producto no disponible');
      validarStock(producto, item.cantidad);
      detalles.push({ ...item, precio: Number(producto.precio) });
      await client.query('UPDATE productos SET stock = stock - $1 WHERE id = $2',
        [item.cantidad, producto.id]);
    }
    const total = calcularTotal(detalles);
    const pedido = (await client.query(
      'INSERT INTO pedidos (usuario_id, total) VALUES ($1, $2) RETURNING *',
      [usuarioId, total])).rows[0];
    for (const d of detalles) {
      await client.query(
        'INSERT INTO detalle_pedido (pedido_id, producto_id, cantidad, precio_unitario) VALUES ($1,$2,$3,$4)',
        [pedido.id, d.producto_id, d.cantidad, d.precio]);
    }
    await client.query('COMMIT');
    res.status(201).json(pedido);
  } catch (e) {
    await client.query('ROLLBACK');
    throw e;
  } finally {
    client.release();
  }
  ```

- El precio y el total salen SIEMPRE de la base de datos, nunca de lo que mande el frontend. Si no hay stock, validarStock lanza el 400 con el mensaje claro y el ROLLBACK deja el stock intacto.
- GET /api/pedidos: el cliente recibe solo los suyos (WHERE usuario_id = req.usuario.id) y el admin recibe todos (con el nombre del usuario mediante un JOIN). GET /api/pedidos/:id: 404 si no existe y 403 si un cliente pide un pedido de otra persona. Incluir en la respuesta el detalle (productos y cantidades).
- PATCH /api/pedidos/:id/estado (solo admin): recibe { estado } y debe ser uno de pendiente, preparando, entregado o cancelado; si no, 400. 404 si el pedido no existe.
- DELETE /api/pedidos/:id (cancelar): el cliente solo puede cancelar los suyos y solo si están pendientes. No borra la fila: cambia el estado a cancelado y devuelve el stock a cada producto (dentro de otra transacción). 404 si no existe.
- Subir con el Pull Request feat/pedidos.

**Paso 7. Menú y Horarios (Bloque 3)**

- Crear la rama feat/horarios-menu. GET /api/menu (público): traer los productos con disponible = true y agruparlos por categoría en un objeto, por ejemplo { "Panes": [ ... ], "Bebidas": [ ... ] }. Se arma con un reduce sobre las filas.
- GET /api/horarios (público): devuelve el arreglo de los 7 horarios ordenado por dia_semana. PUT /api/horarios/:id (solo admin): recibe hora_apertura, hora_cierre, cupo_por_franja y activo. Validar que la hora de cierre sea mayor que la de apertura y que el cupo sea mayor a 0 (si no, 400). 404 si el id no existe.
- Comprobar que el seed dejó los horarios de domingo (0) a sábado (6): Leonardo los usa para validar las reservas.

**Paso 8. Manejo de errores y documentación Swagger (Bloque 3)**

- El middleware global de errores ya está creado (Paso 4). Revisar que todas las rutas lo usen y que NO haya res.status(500) escrito a mano en los controladores: los errores inesperados deben llegar al middleware para responder siempre { error, mensaje }.
- Crear la rama feat/swagger. Agregar en src/app.js, antes de las rutas:

  ```javascript
  const swaggerUi = require('swagger-ui-express');
  const swaggerJsdoc = require('swagger-jsdoc');

  const spec = swaggerJsdoc({
    definition: {
      openapi: '3.0.0',
      info: { title: 'API Panadería', version: '1.0.0' },
      components: {
        securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } },
      },
    },
    apis: ['./src/routes/*.js'],
  });
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(spec));
  ```

- Documentar cada endpoint con un comentario justo encima de la ruta, en el mismo archivo de routes. Ejemplo:

  ```javascript
  /**
   * @openapi
   * /api/productos/{id}:
   *   get:
   *     summary: Obtiene un producto por id
   *     tags: [Productos]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema: { type: integer }
   *     responses:
   *       200: { description: Producto encontrado }
   *       404: { description: El producto no existe }
   */
  router.get('/:id', ctrl.obtener);
  ```

- En las rutas protegidas agregar dentro del método: security: [ { bearerAuth: [] } ].
- Abrir http://localhost:3000/api-docs. Resultado esperado: una página con todos los endpoints agrupados. Para probar uno protegido: primero hacer login (en Swagger o en Bruno), copiar el token, presionar el botón Authorize (candado), pegar el token y confirmar. Leonardo y las reservas documentan sus propias rutas igual.
- Respaldo exigido por la ACA: si por tiempo no queda Swagger completo, la tabla de endpoints de la sección 6.2 sirve como documentación.

**Paso 9. Pruebas unitarias con Jest (Bloque 3 y 4)**

- Crear la rama feat/pruebas-unitarias y el archivo backend/tests/pedido.test.js:

  ```javascript
  const { calcularTotal, validarStock } = require('../src/services/pedidoService');
  const errorHandler = require('../src/middlewares/errorHandler');

  test('PA-01: el total del pedido se calcula correctamente', () => {
    const items = [{ precio: 1500, cantidad: 2 }, { precio: 3000, cantidad: 1 }];
    expect(calcularTotal(items)).toBe(6000);
  });

  test('PA-02: un pedido con cantidad mayor al stock es rechazado', () => {
    expect(() => validarStock({ nombre: 'Pan', stock: 3 }, 5)).toThrow('Stock insuficiente');
  });

  test('PA-03: un error inesperado responde 500 con formato { error, mensaje }', () => {
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    jest.spyOn(console, 'error').mockImplementation(() => {});
    errorHandler(new Error('falló algo'), {}, res, () => {});
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ error: expect.any(String), mensaje: expect.any(String) })
    );
  });
  ```

- Ejecutar con npm test dentro de backend. Resultado esperado: Tests: 3 passed. Si falla alguna, leer el mensaje: dice cuál fue el valor esperado y cuál el recibido.
- Tomar captura de la terminal con las tres pruebas en verde (PA-01 a PA-03) y pasársela a Yurany. Subir con el Pull Request feat/pruebas-unitarias.

**Paso 10. Preparar el video y el informe**

- Para el video (Swagger y base de datos): dejar abierto /api-docs y DBeaver con la tabla pedidos, detalle_pedido, reservas y productos listas para mostrar el pedido y la reserva recién creados y el stock descontado.
- Para el informe, sección 3: exportar el MER (docs/MER.png). Sección 4: escribir una lista de los endpoints con método, ruta, acceso y códigos (se puede copiar la tabla 6.2), y el modelo de datos.

#### Entregables

- Script de base de datos (schema.sql y seed.sql) y MER.
- Código fuente del backend: productos, menú, pedidos, detalle y horarios.
- Documentación Swagger en /api-docs.
- 3 pruebas unitarias con Jest (incluida la del error 500).
- Texto para el informe, sección 4 (endpoints) y modelo de datos.

#### Evidencia de commits (para el 10% de trabajo colaborativo)

- Pull Requests por funcionalidad: feat/db-schema, feat/backend-base, feat/productos-crud, feat/pedidos, feat/horarios-menu, feat/swagger, feat/pruebas-unitarias.
- Mínimo 8 commits repartidos en el día y 3 Pull Requests revisados de los demás.

### Leonardo — Backend (autenticación) + CI/CD + Nube AWS

**Objetivo:** implementar autenticación, roles y el módulo de reservas, automatizar con GitHub Actions y desplegar al menos un componente en AWS con capa gratuita.

#### Pasos a seguir

**Paso 1. Crear la cuenta de AWS y dejarla segura (Bloque 1, es lo PRIMERO que se hace)**

- Entrar a aws.amazon.com y presionar Create an AWS Account (Crear una cuenta de AWS). Escribir un correo (será el usuario raíz o root), un nombre de cuenta y presionar Verify email address. Llega un código al correo: escribirlo. Crear la contraseña del usuario raíz.
- Elegir el tipo de cuenta Personal. Llenar nombre, teléfono y dirección.
- AWS pide una tarjeta de crédito o débito con compras internacionales habilitadas, para verificar la identidad. Puede hacer una retención pequeña de verificación. Si ninguno del equipo tiene una tarjeta que AWS acepte, avisar de inmediato: el plan B es Google Cloud (también pide tarjeta) o, solo para el frontend, Firebase Hosting en su plan gratuito Spark, que no necesita tarjeta y también cumple con que al menos un componente esté en la nube (confirmar las condiciones vigentes en su página).
- Verificar el teléfono: AWS llama o envía un SMS con un código. Escribirlo.
- En el plan de soporte elegir Basic support - Free. En el tipo de plan de cuenta elegir **Free plan** (plan gratuito) y NO Paid plan. En las condiciones vigentes al escribir este documento, el plan gratuito da hasta 200 USD en créditos (100 al registrarse y hasta 100 más por completar actividades de la consola, como lanzar una instancia EC2, crear una base RDS o crear un presupuesto), dura 6 meses o hasta gastar los créditos, y solo permite servicios elegibles, de modo que no genera cobros adicionales. Leer la pantalla de AWS el mismo día porque estas condiciones cambian, y copiar los números que se vean ahí para el análisis de costo cero.
- Entrar a console.aws.amazon.com, elegir Root user, escribir el correo y la contraseña. Resultado esperado: se abre la consola con el nombre de la cuenta arriba a la derecha.
- Activar la verificación en dos pasos del usuario raíz: clic en el nombre de la cuenta (arriba a la derecha) > Security credentials > en Multi-factor authentication presionar Assign MFA device > Authenticator app > escanear el código QR con Google Authenticator u otra app > escribir dos códigos consecutivos > Add MFA.
- Elegir la región: arriba a la derecha, junto al nombre, abrir el selector y elegir US East (N. Virginia) us-east-1. Usar SIEMPRE la misma región, porque los recursos (instancias, bases de datos) solo se ven en la región donde se crearon.
- **Presupuesto con alertas (lo que pide RNF-05):** en el buscador de la consola escribir Budgets y entrar a AWS Budgets > Create budget > Use a template (simplified) > Zero spend budget. En Budget name dejar My zero-spend budget (o escribir presupuesto-cero), en Email recipients escribir los correos del equipo separados por coma y presionar Create budget. Esto avisa en cuanto se genere cualquier gasto. Crear además un segundo presupuesto con la plantilla Monthly cost budget con un monto de 5 USD y los mismos correos.
- Activar las alertas de Free Tier: buscar Billing and Cost Management > Billing preferences > Alert preferences > Edit > marcar Receive AWS Free Tier alerts y escribir el correo > Save preferences.
- Buscar la página Free Tier dentro de Billing para ver el uso. Tomar capturas (Windows + Shift + S) de: el presupuesto creado y la página de alertas. Son evidencia para la sección 5 del informe.
- Buena práctica de seguridad: no trabajar todos los días con el usuario raíz. Buscar IAM > Users > Create user > nombre admin-panaderia > marcar Provide user access to the AWS Management Console > I want to create an IAM user > elegir una contraseña > Next > Attach policies directly > buscar y marcar AdministratorAccess > Next > Create user. Iniciar sesión con ese usuario para el resto del trabajo (la URL de inicio de sesión aparece en la pantalla final).

**Paso 2. Diagramas y análisis de costo cero (Bloque 1)**

- Entrar a app.diagrams.net (draw.io). Crear el primer diagrama de arquitectura (nivel contenedores del modelo C4): Usuario > Navegador con la aplicación React > API REST en Node/Express > PostgreSQL, y alrededor la infraestructura de AWS: la instancia EC2 con Docker dentro (contenedor de la API y contenedor de PostgreSQL), el Security Group como una línea punteada alrededor de EC2, y fuera de AWS: GitHub (repositorio) y GitHub Actions con una flecha hacia EC2 que diga despliegue.
- Para usar íconos de AWS: abajo a la izquierda de draw.io presionar More Shapes, marcar AWS (por ejemplo AWS 19 o AWS Architecture) y Apply. Aparecen EC2, S3, RDS y otros para arrastrar.
- Crear un segundo diagrama de componentes del backend: Rutas > Controladores > Servicios > Repositorios > PostgreSQL, con los middlewares verificarToken, soloAdmin y errorHandler, y en el frontend: Páginas, Servicios (Axios) y AuthContext.
- Exportar cada uno: Archivo > Exportar como > PNG, zoom 200%, con la casilla Include a copy of my diagram. Guardar como docs/arquitectura.png y docs/componentes.png, y los editables como .drawio.
- Escribir docs/costo-cero.md con estos apartados (todo con cifras copiadas de la página oficial de AWS el día de hoy, citando la URL y la fecha de consulta, sin inventar números): (1) servicio elegido y tipo de modelo de nube (EC2 es IaaS; RDS sería DBaaS); (2) por qué es gratis: las condiciones del plan gratuito vigentes (créditos, duración de 6 meses, servicios elegibles); (3) límites de cómputo (tipo de instancia), almacenamiento (disco EBS) y transferencia de red; (4) qué pasa cuando se acaban los créditos o el plazo; (5) medidas para no pagar: alertas de presupuesto, solo instancias que AWS marque como elegibles, no dejar recursos de más, y borrar todo al terminar la entrega.
- Subir con git add ., git commit -m "docs: diagramas de arquitectura y analisis de costo cero", rama docs/arquitectura y Pull Request.

**Paso 3. Autenticación y roles (Bloque 1 y 2). Entregar a Cristian a la hora 1:30**

- Crear la rama feat/auth, hacer git pull para traer el proyecto base de Cristian (feat/backend-base). Las librerías bcrypt y jsonwebtoken ya están instaladas en el package.json de Cristian.
- Crear primero los dos middlewares, que son lo que Cristian necesita. Archivo src/middlewares/auth.js:

  ```javascript
  const jwt = require('jsonwebtoken');
  const AppError = require('../utils/AppError');

  function verificarToken(req, res, next) {
    const [tipo, token] = (req.headers.authorization || '').split(' ');
    if (tipo !== 'Bearer' || !token) throw new AppError(401, 'Debes iniciar sesión');
    try {
      req.usuario = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
      throw new AppError(401, 'La sesión no es válida o expiró');
    }
    next();
  }

  function soloAdmin(req, res, next) {
    if (!req.usuario || req.usuario.rol !== 'admin') {
      throw new AppError(403, 'Esta acción es solo para administradores');
    }
    next();
  }

  module.exports = { verificarToken, soloAdmin };
  ```

- Subir estos middlewares cuanto antes (Pull Request feat/auth-middlewares) y avisar a Cristian por el grupo. Es la tarea que más gente espera.
- Crear la ruta POST /api/auth/register (routes/auth.js, controllers/authController.js, repositories/usuariosRepository.js). Pasos de la función: (1) validar que lleguen nombre, correo y contrasena; correo con formato válido; contrasena de mínimo 8 caracteres; si no, AppError(400, ...). (2) Buscar si el correo ya existe (SELECT id FROM usuarios WHERE correo = $1); si existe, AppError(400, 'El correo ya está registrado'). (3) Cifrar con const hash = await bcrypt.hash(contrasena, 10). (4) INSERT con rol 'cliente' siempre (nunca leer el rol del cuerpo de la petición, o cualquiera se registraría como admin). (5) Responder 201 con { id, nombre, correo, rol } sin la contraseña.
- Crear la ruta POST /api/auth/login: validar correo y contrasena (400 si faltan); buscar el usuario por correo; comparar con await bcrypt.compare(contrasena, usuario.contrasena). Si el usuario no existe o la contraseña no coincide, responder 401 con el mismo mensaje en ambos casos (Correo o contraseña incorrectos), para no revelar qué correos existen. Si coincide, generar el token y responder 200:

  ```javascript
  const token = jwt.sign(
    { id: usuario.id, nombre: usuario.nombre, rol: usuario.rol },
    process.env.JWT_SECRET,
    { expiresIn: '2h' }
  );
  res.json({
    token,
    usuario: { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol },
  });
  ```

- Para consultar la base de datos usar siempre pool.query (no pool.connect) en el repositorio de usuarios; así las pruebas de integración pueden simularla fácilmente.
- Registrar en src/app.js solo la línea app.use('/api/auth', require('./routes/auth')); Probar con Bruno o con Swagger: registro (201), registro con correo repetido (400), login bueno (200 con token) y login con clave mala (401). Documentar los endpoints con Swagger igual que Cristian.
- Subir con el Pull Request feat/auth.

**Paso 4. Módulo de Reservas (Bloque 2 y 3)**

- Crear la rama feat/reservas. Archivos: routes/reservas.js, controllers/reservasController.js, services/reservasService.js, repositories/reservasRepository.js. Registrar app.use('/api/reservas', require('./routes/reservas')); en app.js.
- **Franjas:** cada día se divide en franjas de una hora, desde hora_apertura hasta antes de hora_cierre. Ejemplo: abierto de 08:00 a 12:00 da las franjas 08:00, 09:00, 10:00 y 11:00. La hora de una reserva debe ser una de esas franjas exactas.
- **Cómo saber el día de la semana de una fecha** (0 domingo a 6 sábado, igual que la tabla horarios): new Date(fecha + 'T12:00:00Z').getUTCDay(). Se usa el mediodía en UTC para que la zona horaria del servidor no cambie el día.
- **Cómo saber la fecha de hoy en Colombia** (el servidor de AWS está en UTC y a partir de las 7 p. m. hora colombiana ya marca el día siguiente): new Date().toLocaleDateString('en-CA', { timeZone: 'America/Bogota' }), que devuelve el formato AAAA-MM-DD y se puede comparar como texto con la fecha recibida.
- **GET /api/reservas/disponibilidad?fecha=AAAA-MM-DD (público):** si falta la fecha o no tiene el formato correcto, 400. Buscar el horario activo de ese día de la semana; si no hay (cerrado), responder 200 con un arreglo vacío. Para cada franja, calcular los cupos libres con esta consulta y restar del cupo:

  ```sql
  SELECT COALESCE(SUM(num_personas), 0) AS ocupados
  FROM reservas
  WHERE fecha = $1 AND hora = $2 AND estado <> 'cancelada';
  ```

  - Responder el arreglo [ { "hora": "08:00", "cupos_libres": 12 }, ... ] con cupos_libres = cupo_por_franja menos ocupados.
- **POST /api/reservas (solo cliente con sesión, usa verificarToken):** recibe fecha, hora, num_personas y notas. Validar en este orden y, ante el primer fallo, responder 400 con un mensaje claro: (1) campos obligatorios y formatos (fecha AAAA-MM-DD, hora HH:MM); (2) fecha no pasada (comparar con la fecha de hoy en Colombia); (3) num_personas entero entre 1 y 10; (4) existe un horario activo para ese día de la semana; (5) la hora cae en una de las franjas del horario (mayor o igual a la apertura, menor que el cierre y en punto); (6) hay cupo: ocupados + num_personas no puede ser mayor que cupo_por_franja. Si todo está bien, INSERT con usuario_id = req.usuario.id y estado pendiente y responder 201 con la reserva.
- Importante para las pruebas: hacer la consulta del horario del día como la PRIMERA consulta a la base de datos dentro de POST /reservas (antes de la de cupo). La prueba PA-06 simula la base de datos en ese orden.
- **GET /api/reservas:** el cliente recibe solo las suyas (WHERE usuario_id = req.usuario.id) y el admin recibe todas, con el nombre del usuario mediante un JOIN. Ordenar por fecha y hora.
- **PATCH /api/reservas/:id/estado (solo admin, usa verificarToken y soloAdmin):** recibe { estado } con confirmada o cancelada (rechazar es cancelada); si es otro valor, 400. Si la reserva no existe, 404.
- **DELETE /api/reservas/:id (cancelar):** el cliente solo puede cancelar las suyas; el admin cualquiera. No borra la fila: cambia el estado a cancelada. Si la reserva no existe o no es del cliente, 404.
- Probar cada caso con Bruno: reserva buena (201), hora fuera de horario (400), fecha pasada (400), sin token (401), cupo lleno (crear varias reservas hasta pasar el cupo; 400). Subir con el Pull Request feat/reservas.

**Paso 5. Contenerizar el backend con Docker (Bloque 3)**

- Crear la rama feat/docker. Archivo backend/Dockerfile:

  ```dockerfile
  FROM node:22-alpine
  WORKDIR /app
  COPY package*.json ./
  RUN npm ci --omit=dev
  COPY src ./src
  EXPOSE 3000
  CMD ["node", "src/server.js"]
  ```

- Archivo backend/.dockerignore (evita copiar basura y secretos a la imagen):

  ```text
  node_modules
  .env
  tests
  ```

- Archivo docker-compose.yml en la raíz del repositorio (levanta la API y PostgreSQL juntos; los scripts de schema.sql y seed.sql se ejecutan solos la primera vez que se crea la base):

  ```yaml
  services:
    db:
      image: postgres:16
      environment:
        POSTGRES_PASSWORD: ${DB_PASSWORD}
        POSTGRES_DB: panaderia
      volumes:
        - pgdata:/var/lib/postgresql/data
        - ./backend/db/schema.sql:/docker-entrypoint-initdb.d/01-schema.sql
        - ./backend/db/seed.sql:/docker-entrypoint-initdb.d/02-seed.sql
      ports:
        - "127.0.0.1:5433:5432"
      restart: unless-stopped

    api:
      build: ./backend
      env_file: ./backend/.env
      environment:
        DATABASE_URL: postgres://postgres:${DB_PASSWORD}@db:5432/panaderia
      ports:
        - "3000:3000"
      depends_on:
        - db
      restart: unless-stopped

  volumes:
    pgdata:
  ```

- Crear en la raíz un archivo .env (no se sube) con la línea DB_PASSWORD=una-clave-local y un .env.example con DB_PASSWORD=cambia-esto. Comprobar con git status que .env no aparece. Asegurarse de que backend/package-lock.json esté en el repositorio (el comando npm ci lo necesita).
- Si Cristian dejó su contenedor panaderia-db encendido, no hay conflicto de puertos porque el compose usa el 5433 en el computador. Levantar todo con:

  ```bash
  docker compose up --build
  ```

- Resultado esperado: se ven los mensajes de PostgreSQL y luego API escuchando en el puerto 3000. Abrir http://localhost:3000/api/salud y http://localhost:3000/api-docs. Detener con Ctrl+C y docker compose down. Nota: los scripts iniciales solo corren cuando el volumen está vacío; para reiniciar la base desde cero usar docker compose down -v.
- Subir con el Pull Request feat/docker.

**Paso 6. Pruebas de integración PA-04 a PA-06 (Bloque 3 y 4)**

- Crear la rama feat/pruebas-integracion y el archivo backend/tests/integracion.test.js. Las pruebas usan Supertest para llamar a la API sin levantar un servidor, y simulan la base de datos con jest.mock para que funcionen en cualquier computador y en GitHub Actions sin PostgreSQL:

  ```javascript
  const request = require('supertest');
  const bcrypt = require('bcrypt');
  const jwt = require('jsonwebtoken');

  jest.mock('../src/config/db', () => ({ query: jest.fn() }));
  const pool = require('../src/config/db');
  const app = require('../src/app');

  process.env.JWT_SECRET = 'secreto-de-prueba';
  beforeEach(() => pool.query.mockReset());

  test('PA-04: login correcto devuelve 200 y token', async () => {
    const hash = await bcrypt.hash('Clave12345', 10);
    pool.query.mockResolvedValueOnce({
      rows: [{ id: 1, nombre: 'Ana', correo: 'ana@test.com', contrasena: hash, rol: 'cliente' }],
    });
    const res = await request(app).post('/api/auth/login')
      .send({ correo: 'ana@test.com', contrasena: 'Clave12345' });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  test('PA-05: ruta de administrador sin permiso devuelve 401 o 403', async () => {
    const tokenCliente = jwt.sign({ id: 2, rol: 'cliente' }, 'secreto-de-prueba');
    const res = await request(app).post('/api/productos')
      .set('Authorization', `Bearer ${tokenCliente}`)
      .send({ nombre: 'Pan', precio: 1000, stock: 5, categoria: 'Panes' });
    expect([401, 403]).toContain(res.status);
  });

  test('PA-06: una reserva fuera del horario devuelve 400', async () => {
    const token = jwt.sign({ id: 2, rol: 'cliente' }, 'secreto-de-prueba');
    // primera consulta de POST /reservas: el horario de ese día (abre 08:00, cierra 18:00)
    pool.query.mockResolvedValueOnce({
      rows: [{ dia_semana: 2, hora_apertura: '08:00', hora_cierre: '18:00', cupo_por_franja: 20, activo: true }],
    });
    const res = await request(app).post('/api/reservas')
      .set('Authorization', `Bearer ${token}`)
      .send({ fecha: '2099-01-06', hora: '03:00', num_personas: 2, notas: '' });
    expect(res.status).toBe(400);
  });
  ```

- Si PA-06 falla con otro código, casi siempre es que la implementación hace sus consultas en otro orden que el de la simulación; ajustar el orden de los mockResolvedValueOnce al de tu código (o el código al orden indicado en el Paso 4). Si PA-04 falla con error de JWT, comprobar que el controlador de login lea process.env.JWT_SECRET en el momento de la petición y no al cargar el archivo.
- Ejecutar npm test en backend. Resultado esperado: Tests: 6 passed (los 3 unitarios de Cristian y estos 3). Tomar captura y pasársela a Yurany. Subir con el Pull Request feat/pruebas-integracion.

**Paso 7. Pipeline de CI con GitHub Actions (Bloque 3)**

- Crear la rama ci/github-actions. Crear el archivo .github/workflows/ci.yml (la carpeta empieza con punto y debe llamarse exactamente así). Este flujo se ejecuta en cada Pull Request hacia main: instala dependencias y corre las pruebas del backend y el build del frontend:

  ```yaml
  name: CI
  on:
    pull_request:
      branches: [main]

  jobs:
    backend:
      runs-on: ubuntu-latest
      defaults:
        run:
          working-directory: backend
      steps:
        - uses: actions/checkout@v4
        - uses: actions/setup-node@v4
          with:
            node-version: 22
            cache: npm
            cache-dependency-path: backend/package-lock.json
        - run: npm ci
        - run: npm test

    frontend:
      runs-on: ubuntu-latest
      defaults:
        run:
          working-directory: frontend
      steps:
        - uses: actions/checkout@v4
        - uses: actions/setup-node@v4
          with:
            node-version: 22
            cache: npm
            cache-dependency-path: frontend/package-lock.json
        - run: npm ci
        - run: npm run build
  ```

- Subir y abrir el Pull Request. En la página del Pull Request, al fondo, aparece el bloque de verificaciones: primero en amarillo (corriendo) y luego en verde con All checks have passed. Para ver el detalle, presionar Details o abrir la pestaña Actions del repositorio. Tomar captura del Pull Request con las verificaciones en verde.
- Si queda en rojo: abrir Actions > clic en la ejecución fallida > clic en el trabajo (backend o frontend) > ver el paso con la X roja y leer el error. Los errores más comunes son que falte el package-lock.json en el repositorio o que el comando se ejecute en una carpeta equivocada.
- Cuando el CI haya corrido una vez, pedirle a Yurany que lo marque como obligatorio en la protección de main (Require status checks to pass before merging).

**Paso 8. Crear y configurar la instancia EC2 en AWS (Bloque 3 y 4)**

- Plan base que cumple la ACA: la API y PostgreSQL corren con Docker en una instancia EC2. Es lo más simple y se mantiene dentro de la capa gratuita. La alternativa con RDS está al final de este paso.
- **Crear el rol para administrar la instancia sin abrir SSH al mundo:** en la consola buscar IAM > Roles > Create role > en Trusted entity type elegir AWS service y en Use case elegir EC2 > Next > buscar y marcar la política AmazonSSMManagedInstanceCore > Next > Role name: panaderia-ec2-ssm > Create role.
- **Lanzar la instancia:** buscar EC2 > Instances > botón naranja Launch instances. Verificar arriba que la región sea la misma (N. Virginia).
  - Name: panaderia-api.
  - Application and OS Images: Ubuntu, y en la lista elegir Ubuntu Server 24.04 LTS (debe decir Free tier eligible).
  - Instance type: elegir el que AWS marque como Free tier eligible (normalmente t3.micro o t2.micro). No elegir tipos más grandes: pueden no estar permitidos en el plan gratuito o gastar créditos.
  - Key pair (login): presionar Create new key pair > nombre panaderia-key > tipo RSA > formato .pem > Create key pair. El navegador descarga panaderia-key.pem. Guardarlo en una carpeta segura (por ejemplo ~/.ssh) y NUNCA subirlo a GitHub. Solo se puede descargar esta vez.
  - Network settings > presionar Edit. Auto-assign public IP: Enable. Firewall: Create security group, nombre panaderia-sg. Reglas de entrada (inbound): (1) SSH, puerto 22, origen My IP (solo tu dirección, nunca Anywhere); (2) agregar con Add security group rule: tipo Custom TCP, puerto 3000, origen Anywhere-IPv4 (0.0.0.0/0), que es el puerto público de la API. NO abrir el puerto 5432: la base de datos solo debe ser accesible dentro del servidor.
  - Configure storage: dejar el disco por defecto (8 GiB gp3).
  - Advanced details > IAM instance profile: elegir panaderia-ec2-ssm.
  - Presionar Launch instance. Resultado esperado: mensaje de éxito. Presionar View all instances.
- Esperar 1 a 2 minutos hasta que Instance state sea Running y Status check diga 2/2 checks passed. Al seleccionar la instancia (clic en su ID), abajo aparecen sus datos: copiar la Public IPv4 address. Esa es la dirección pública de la API: http://ESA_IP:3000.
- Atención: la IP pública cambia si se detiene y vuelve a iniciar la instancia. Desde que se entregue la URL al equipo, no apagarla. Si hay que reiniciarla, hay que actualizar la IP en el frontend (.env), en el ambiente aws de Bruno, en el informe y en el video.
- **Conectarse a la instancia:** opción 1, desde la terminal (Git Bash): primero mover la llave y restringir permisos, y luego conectar:

  ```bash
  mkdir -p ~/.ssh && mv ~/Downloads/panaderia-key.pem ~/.ssh/
  chmod 400 ~/.ssh/panaderia-key.pem
  ssh -i ~/.ssh/panaderia-key.pem ubuntu@IP_PUBLICA
  ```

  - La primera vez pregunta Are you sure you want to continue connecting: escribir yes. Resultado esperado: el cursor cambia a ubuntu@ip-...:~$.
  - Opción 2, sin tocar el puerto 22: en la consola EC2 seleccionar la instancia > Connect > pestaña Session Manager > Connect (puede tardar unos minutos en habilitarse después de crear el rol). Abre una terminal en el navegador.
- **Instalar Docker y Git en el servidor** (ejecutar en la terminal de la instancia). Después de agregar el usuario al grupo docker, salir con exit y volver a entrar para que el cambio aplique:

  ```bash
  sudo apt-get update
  sudo apt-get install -y docker.io docker-compose-v2 git
  sudo usermod -aG docker ubuntu
  exit
  ```

- Si más adelante docker compose --build se queda sin memoria (la instancia gratuita tiene 1 GB), crear un espacio de intercambio de 1 GB: sudo fallocate -l 1G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile
- **Traer el código y configurarlo:** volver a conectarse y ejecutar (cambiando USUARIO/REPO por los del repositorio, que es público y no pide contraseña):

  ```bash
  git clone https://github.com/USUARIO/REPO.git panaderia
  cd panaderia
  openssl rand -hex 32
  ```

  - El último comando imprime una cadena larga aleatoria: copiarla; será el JWT_SECRET.
- Crear los archivos de variables de entorno EN EL SERVIDOR (nunca en GitHub). Se edita con nano: se escribe el contenido, se guarda con Ctrl+O y Enter, y se sale con Ctrl+X.

  ```bash
  nano .env
  ```

  - Contenido de .env (raíz): DB_PASSWORD=una-clave-fuerte-que-no-sea-la-de-pruebas

  ```bash
  nano backend/.env
  ```

  - Contenido de backend/.env: PORT=3000, JWT_SECRET=la cadena larga que generaste, DATABASE_URL=postgres://postgres:LA_MISMA_CLAVE@db:5432/panaderia y CORS_ORIGIN=http://localhost:5173 (si más adelante el frontend se publica en S3, agregar su dirección separada por coma, sin espacios).
- Levantar todo y comprobar:

  ```bash
  docker compose up -d --build
  docker compose ps
  curl http://localhost:3000/api/salud
  ```

  - Resultado esperado: docker compose ps muestra los servicios db y api en estado running, y curl responde {"ok":true}. Si algo falla, ver los registros con docker compose logs api.
- Desde el computador, abrir en el navegador http://IP_PUBLICA:3000/api/salud y http://IP_PUBLICA:3000/api-docs. Si no abren, revisar la regla del puerto 3000 en el Security Group (EC2 > Security Groups > panaderia-sg > Inbound rules).
- **Alternativa con base de datos administrada (RDS), solo si sobra tiempo:** buscar RDS > Create database > Standard create > PostgreSQL > Templates: Free tier > DB instance identifier panaderia-db > usuario postgres y una contraseña > en Connectivity elegir Connect to an EC2 compute resource y seleccionar panaderia-api > Public access: No > en Additional configuration poner Initial database name panaderia > Create database. Tarda unos 10 minutos. Luego instalar el cliente (sudo apt-get install -y postgresql-client) y cargar los scripts con psql "host=ENDPOINT user=postgres dbname=panaderia" -f backend/db/schema.sql (y seed.sql), y cambiar DATABASE_URL en backend/.env al endpoint de RDS. Si se usa RDS, borrar todo al terminar porque gasta créditos.
- Probar con Bruno: en el ambiente aws poner baseUrl = http://IP_PUBLICA:3000/api y ejecutar la colección completa. Entregar la URL pública a Yurany (informe y Bruno) y a Caren (VITE_API_URL).

**Paso 9. Despliegue automático con GitHub Actions (Bloque 3 y 4)**

- Se usa AWS Systems Manager (SSM) para que GitHub le ordene a la instancia que se actualice, sin abrir el puerto 22 a todo internet. La instancia ya tiene el rol del Paso 8.
- Comprobar que la instancia aparece como administrada: buscar Systems Manager > Fleet Manager. La instancia panaderia-api debe aparecer con estado Online (puede tardar unos minutos).
- Crear un usuario de IAM solo para GitHub: IAM > Users > Create user > nombre github-deploy > Next > Attach policies directly > marcar AmazonSSMFullAccess > Create user. (Es una simplificación para el plazo de un día; en un proyecto real se limitaría el permiso a ssm:SendCommand sobre esa instancia.) Abrir el usuario > pestaña Security credentials > Create access key > Application running outside AWS > Create access key. Copiar el Access key ID y el Secret access key (el secreto se muestra una sola vez).
- Guardarlos en GitHub: repositorio > Settings > Secrets and variables > Actions > New repository secret. Crear cuatro secretos con estos nombres: AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_REGION (valor us-east-1) y EC2_INSTANCE_ID (el ID que empieza por i- de la instancia). Nunca pegar estos valores en el código ni en el chat del grupo.
- Crear la rama deploy/aws y el archivo .github/workflows/deploy.yml:

  ```yaml
  name: Deploy
  on:
    push:
      branches: [main]
    workflow_dispatch:

  jobs:
    deploy:
      runs-on: ubuntu-latest
      steps:
        - uses: aws-actions/configure-aws-credentials@v4
          with:
            aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
            aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
            aws-region: ${{ secrets.AWS_REGION }}
        - name: Actualizar la instancia EC2 con SSM
          run: |
            aws ssm send-command \
              --instance-ids "${{ secrets.EC2_INSTANCE_ID }}" \
              --document-name "AWS-RunShellScript" \
              --comment "Deploy panaderia" \
              --parameters 'commands=["cd /home/ubuntu/panaderia","sudo -u ubuntu git pull","sudo -u ubuntu docker compose up -d --build"]'
  ```

- Hacer el Pull Request y el merge. Al quedar en main, el flujo se ejecuta solo (también se puede lanzar a mano en Actions > Deploy > Run workflow). Resultado esperado: la ejecución en verde. El comando se manda al servidor y se aplica en un minuto o dos; comprobarlo abriendo http://IP_PUBLICA:3000/api/salud.
- Si queda en rojo con un error de permisos, revisar que el usuario github-deploy tenga la política y que los cuatro secretos tengan los nombres exactos. Si el comando se envía pero no se actualiza, entrar a Systems Manager > Run Command > Command history y ver la salida del comando.

**Paso 10. Frontend en la nube (opcional, recortable; Bloque 4)**

- Solo si hay tiempo. Con Caren: ella entrega la carpeta dist (npm run build con VITE_API_URL apuntando a la IP pública). Usar un bucket de S3 como sitio web estático. Se usa S3 y no un servicio con https porque la API está en http y el navegador bloquea una página https que llama a una API http.
- Buscar S3 > Create bucket > Bucket name: un nombre único, por ejemplo panaderia-aca-frontend-NOMBRE > misma región > desmarcar Block all public access y marcar la casilla de reconocimiento > Create bucket.
- Abrir el bucket > pestaña Properties > bajar hasta Static website hosting > Edit > Enable > Index document: index.html y Error document: index.html > Save changes.
- Pestaña Permissions > Bucket policy > Edit > pegar esta política cambiando NOMBRE-DEL-BUCKET > Save changes:

  ```json
  {
    "Version": "2012-10-17",
    "Statement": [{
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::NOMBRE-DEL-BUCKET/*"
    }]
  }
  ```

- Pestaña Objects > Upload > Add files y Add folder: subir el contenido de la carpeta dist (index.html y la carpeta assets) > Upload. La dirección del sitio está en Properties > Static website hosting (Bucket website endpoint). Abrirla y comprobar que carga el menú.
- Agregar esa dirección (http://...s3-website-...amazonaws.com) a CORS_ORIGIN en backend/.env del servidor, separada por coma del localhost, y reiniciar con docker compose up -d.
- Esta carpeta pública solo debe tener archivos del sitio, nunca claves. El bucket también gasta de la capa gratuita: vaciarlo y borrarlo al terminar.

**Paso 11. Capturas de la consola de AWS (durante el día, no al final)**

- Tomar estas capturas en el momento: (1) EC2 > Instances con la instancia en Running y su Public IPv4 visible; (2) los detalles de la instancia con el tipo de instancia; (3) el Security Group con las reglas de entrada; (4) IAM mostrando el rol; (5) Billing > Free Tier o la página de créditos; (6) AWS Budgets con el presupuesto creado; (7) el navegador en http://IP_PUBLICA:3000/api-docs; (8) GitHub Actions con el Deploy y el CI en verde; (9) si se hizo, el bucket de S3 o RDS.
- Guardarlas en docs/aws/ (nombres como 01-ec2-running.png) y subirlas en el Pull Request deploy/aws. Ningún dato secreto debe verse en las capturas (llaves, secretos, contraseñas): taparlos antes si aparecen.
- Tener un par de capturas de respaldo para el video por si algo falla en vivo.

**Paso 12. Texto del informe (sección 3 y sección 5) y cierre**

- Sección 3 (con Cristian y Yurany): diagrama de arquitectura, stack tecnológico y justificación en un párrafo por cada tecnología.
- Sección 5 con estos subtítulos: 5.1 Proveedor y servicio elegido y por qué (AWS, EC2 como IaaS); 5.2 Análisis de costo cero (lo del archivo costo-cero.md); 5.3 Arquitectura del componente desplegado (diagrama); 5.4 Configuración de red y seguridad básica (Security Group con 22 solo desde mi IP y 3000 público, 5432 cerrado, variables de entorno en el servidor, rol IAM, secretos en GitHub Secrets, MFA y alertas de presupuesto); 5.5 Evidencias de despliegue (las capturas) y URL pública; 5.6 Despliegue continuo con GitHub Actions.
- A las 7:30 se congela el código: después de esa hora solo se arreglan errores graves.
- **Al terminar la entrega y recibir la calificación:** borrar los recursos para no gastar créditos. EC2 > seleccionar la instancia > Instance state > Terminate instance; eliminar la base RDS y el bucket S3 si se crearon, y revisar Billing que no quede nada corriendo. No hacerlo antes de que el docente califique, porque el enlace a la nube debe seguir activo.

#### Entregables

- Diagrama de arquitectura y análisis de costo cero.
- Autenticación, roles, middlewares y módulo de reservas.
- Dockerfile, docker-compose y workflows de GitHub Actions.
- Backend (o frontend) desplegado en AWS con URL pública activa.
- Capturas de la consola de AWS.
- Texto para el informe, sección 5 (nube).

#### Evidencia de commits (para el 10% de trabajo colaborativo)

- Pull Requests: feat/auth, feat/reservas, feat/docker, ci/github-actions, deploy/aws, feat/pruebas-integracion y docs/arquitectura.
- Mínimo 8 commits repartidos en el día y 3 Pull Requests revisados de los demás.

## 8. Video de sustentación: qué dice cada uno

**Reglas:** máximo 5 minutos, los 4 aparecen en cámara y hablan, y todo se graba con pantalla compartida y cámaras visibles (Zoom o Teams). Se sube a YouTube como Público o No listado.

Los textos son una guía: léanlos 2 o 3 veces y dígalos con sus propias palabras. Antes de grabar, dejen cargados datos de prueba, tengan abiertas todas las pestañas necesarias y ensayen con cronómetro.

**0:00 - 0:40  |  YURANY (en cámara)**

*Muestra en pantalla: Las 4 cámaras visibles, sin compartir pantalla todavía.*

> "Hola, somos el equipo de Ingeniería Web de la CUN. Yo soy Yurany y estoy encargada de la documentación, las pruebas con Bruno y la coordinación del proyecto. Nuestro proyecto es [nombre de la panadería], un sitio web full-stack para que los clientes de una panadería vean el menú y los horarios, hagan pedidos en línea y reserven su visita, y para que el administrador gestione productos, pedidos, horarios y reservas."
>
> "Les presento al equipo."
>
> CAREN: "Soy Caren, desarrollé el frontend con React, Vite y Tailwind."
>
> CRISTIAN: "Soy Cristian, me encargué del backend, la base de datos PostgreSQL y la API REST."
>
> LEONARDO: "Soy Leonardo, hice la autenticación, el pipeline de GitHub Actions y el despliegue en AWS."

**0:40 - 1:05  |  LEONARDO**

*Muestra en pantalla: Diagrama de arquitectura (docs/arquitectura.png).*

> "Esta es la arquitectura. El usuario entra desde el navegador a la aplicación React, que consume la API REST hecha en Node con Express. La API guarda la información en PostgreSQL. El backend está desplegado en AWS usando la capa gratuita, y cada cambio pasa por GitHub Actions antes de llegar a producción."

**1:05 - 2:05  |  CAREN**

*Muestra en pantalla: El sitio funcionando: inicio con horarios, menú, login, pedido y reserva. Reducir la ventana del navegador para mostrar lo responsivo.*

> "Les muestro el frontend. En el inicio vemos los horarios de atención y en el menú los productos con búsqueda y filtros. Si entro a un producto veo su detalle y puedo agregarlo al pedido. Para hacer el pedido debo iniciar sesión; aquí pueden ver que el formulario valida el correo y la contraseña antes de enviar."
>
> "Hago el pedido y aparece en 'Mis pedidos'. Ahora hago una reserva: elijo fecha, hora y número de personas, y el sistema solo deja reservar dentro del horario de atención y con cupo disponible. El diseño es responsivo: si reduzco la ventana, se adapta a tableta y celular."

**2:05 - 2:45  |  CRISTIAN**

*Muestra en pantalla: Swagger (/api-docs) y la base de datos (por ejemplo DBeaver o pgAdmin) mostrando el pedido y la reserva recién creados.*

> "Ahora el backend. Esta es la documentación Swagger con los endpoints de productos, pedidos, horarios, reservas y autenticación. Cada endpoint devuelve el código HTTP correcto: 201 al crear, 400 si los datos son inválidos, 404 si no existe, 401 y 403 según los permisos."
>
> "Aquí en la base de datos se ven el pedido y la reserva que Caren acaba de crear, con el detalle del pedido, y el stock del producto ya descontado. El total lo calcula el backend, no el frontend."

**2:45 - 3:15  |  LEONARDO**

*Muestra en pantalla: Consola de AWS (instancia en ejecución, Security Group) y pestaña de GitHub Actions con el pipeline en verde.*

> "El backend está en AWS. Esta es la instancia EC2 que usamos dentro de la capa gratuita, con un Security Group que solo abre los puertos necesarios, y las variables de entorno cargadas en el servidor, sin llaves en el código. Aquí está la URL pública que responde."
>
> "Y este es el pipeline de GitHub Actions: en cada Pull Request corre las pruebas automáticamente y al hacer merge en main se despliega."

**3:15 - 4:00  |  YURANY**

*Muestra en pantalla: Bruno ejecutando la colección completa contra la URL de AWS.*

> "Pasamos a las pruebas. En Bruno tenemos una colección de 16 peticiones que cubre GET, POST, PUT y DELETE, con casos exitosos y casos de error. La ejecuto contra la URL de AWS."
>
> "Vean que los casos exitosos devuelven 200 y 201, y los casos de error devuelven lo esperado: 401 sin token, 404 con un producto que no existe y 400 cuando el pedido supera el stock o la reserva cae fuera del horario. Todas las aserciones pasan."

**4:00 - 4:30  |  CRISTIAN y LEONARDO**

*Muestra en pantalla: Terminal ejecutando npm test.*

> CRISTIAN: "También tenemos pruebas automatizadas con Jest. Ejecuto npm test."
>
> CRISTIAN: "Estas tres pruebas unitarias validan el cálculo del total, el control de stock y que un error inesperado responda 500."
>
> LEONARDO: "Y estas tres pruebas de integración con Supertest verifican el login, que un usuario sin permisos reciba error y que una reserva fuera de horario sea rechazada. Las seis pasan."

**4:30 - 5:00  |  YURANY y todos (en cámara)**

*Muestra en pantalla: Las 4 cámaras visibles.*

> YURANY: "En resumen, integramos frontend, backend, base de datos, nube y pruebas, trabajando con GitHub Projects y Pull Requests revisados por todos."
>
> CAREN: "Aprendimos a consumir una API real y a hacer interfaces responsivas."
>
> CRISTIAN: "Aprendimos a diseñar una API segura con validaciones y manejo de errores."
>
> LEONARDO: "Y a automatizar el despliegue en la nube sin salirnos de la capa gratuita."
>
> TODOS: "Gracias por ver nuestro proyecto."

**Antes de grabar:** reemplazar [nombre de la panadería] por el nombre real, confirmar que la URL de AWS está activa y tener ya creado el usuario admin, un usuario cliente y los horarios cargados para la demo. Tengan también capturas de respaldo de la consola de AWS y de Bruno en verde por si algo falla en vivo.

## 9. Estructura del informe final (PDF)

El informe debe seguir este orden, exactamente como lo pide la ACA.

| Sección del informe | Quién la escribe |
| --- | --- |
| **1. Portada (título, integrantes, ficha, programa, asignatura, docente)** | Yurany |
| **2. Introducción y alcance (problema, justificación, objetivos)** | Yurany (con ayuda de todos) |
| **3. Arquitectura y organización del equipo (diagrama, MER, stack, matriz de roles con commits)** | Leonardo (diagrama y stack), Cristian (MER), Yurany (matriz de roles) |
| **4. Desarrollo Frontend y Backend (módulos, endpoints, capturas responsivas)** | Caren (frontend), Cristian (backend) |
| **5. Propuesta e implementación en la nube (justificación, arquitectura, evidencias)** | Leonardo |
| **6. Serie de pruebas de validación (matriz, evidencias, manejo de errores)** | Yurany (con resultados de Cristian y Leonardo) |
| **7. Enlaces (repositorio, sitio en la nube, video de YouTube)** | Yurany |
| **8. Conclusiones y lecciones aprendidas** | Cada uno escribe un párrafo, Yurany unifica |

### 9.1 Textos base del informe (copiar y ajustar)

**Planteamiento del problema.** Muchas panaderías pequeñas reciben pedidos y reservas por llamadas o mensajes, lo que genera errores, desorden en los horarios y clientes que no saben qué hay disponible ni cuándo pueden visitar el local. Se necesita un sistema en línea donde el cliente consulte el menú y los horarios, haga pedidos y reserve, y donde el administrador controle todo desde un solo lugar.

**Justificación tecnológica.** Se eligió una arquitectura desacoplada con frontend en React y backend con API REST, porque permite desarrollar y probar cada capa por separado. PostgreSQL se usa porque el modelo es relacional (usuarios, pedidos, productos, reservas). El despliegue en AWS con capa gratuita permite publicar el sistema sin costo, y GitHub Actions automatiza las pruebas y el despliegue.

**Objetivo general.** Desarrollar un sitio web full-stack para una panadería que permita consultar el menú, hacer pedidos, reservar y administrar horarios, desplegado en la nube con recursos de capa gratuita y validado con pruebas.

**Objetivos específicos.**

- Diseñar la arquitectura, el modelo de datos y la distribución de roles del equipo.
- Construir una interfaz responsiva con 7 vistas conectadas a la API.
- Implementar una API REST con CRUD, validaciones, autenticación por roles y persistencia en PostgreSQL.
- Desplegar al menos un componente en AWS usando solo la capa gratuita.
- Validar el sistema con pruebas de API, pruebas automatizadas y pruebas funcionales de interfaz.

## 10. Lista de verificación final

|  | Verificación final antes de entregar | Responsable |
| --- | --- | --- |
| ☐ | Repositorio con historial de commits de los 4 integrantes | Yurany |
| ☐ | Tablero de GitHub Projects con tareas y Pull Requests aprobados | Yurany |
| ☐ | Frontend con 7 vistas conectadas a la API y responsivo, con validaciones en el cliente | Caren |
| ☐ | CRUD completo de entidades relacionadas con BD (productos, pedidos, reservas, horarios) | Cristian |
| ☐ | Códigos HTTP 200, 201, 400, 401/403, 404 y 500 implementados | Cristian |
| ☐ | Swagger o tabla de endpoints documentada | Cristian |
| ☐ | Menú, horarios, pedidos y reservas funcionando de punta a punta (frontend, API y BD) | Caren, Cristian y Leonardo |
| ☐ | Componente desplegado en AWS con URL pública activa | Leonardo |
| ☐ | Alertas de presupuesto configuradas y solo recursos Free Tier | Leonardo |
| ☐ | Colección Bruno (16 peticiones, el mínimo exigido es 8) con aserciones y exportada también en formato Postman | Yurany |
| ☐ | 6 pruebas automatizadas pasando (el mínimo exigido es 4) | Cristian y Leonardo |
| ☐ | Matriz de casos de prueba (API, automatizadas y funcionales PF-01 a PF-08) con capturas | Yurany |
| ☐ | Prueba de conectividad frontend a API en AWS (PF-08) con captura | Caren |
| ☐ | Requerimientos funcionales y no funcionales incluidos en el informe | Yurany |
| ☐ | Cada integrante tiene mínimo 8 commits y 2 Pull Requests propios | Todos |
| ☐ | Video de máximo 5 minutos con los 4 en cámara, en YouTube público o no listado | Todos |
| ☐ | PDF único con enlaces activos y verificados | Yurany |

**Nota:** las condiciones del Free Tier de AWS cambian con el tiempo. Antes de crear la cuenta, Leonardo debe revisar la página oficial de AWS y configurar alertas de presupuesto para no generar cobros.
