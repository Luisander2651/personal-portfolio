# Spec 016 — Actualización del CV

- **Estado:** Terminado (PR #1, 2026-12-14)
- **Tamaño:** L
- **Rama:** `spec/016-cv-update`
- **Depende de:** ninguno pendiente (parte de las specs 004 a 008 y 015, terminadas)
- **Aprobado por:** Luisander, 2026-12-14, con dos cambios: DentissaApp queda como Finalizado y el Auth Microservice se retira por ahora

## Objetivo

Que quien visite el sitio vea el perfil actual del autor: su trabajo en Digie, sus proyectos y tecnologías recientes y su ingeniería terminada, con los mismos datos en español y en inglés. Absorbe el pendiente `016 skills-update` de `docs/workflow.md`.

## Referencias

- Fuente: CV en inglés entregado por Luisander el 2026-12-14 (`CV_Luis_Mario_Gutierrez.docx`, no se sube al repo).
- `funcionamiento.md` §3, §4 y §5; `guia-tecnica.md` §4.
- Constitución §4 (contenido en colecciones), §8 (datos veraces) y §9 (idioma).
- Diseño: `designs/004` a `designs/008`. Sistema de diseño (2026-10-18): "Estados (semánticos)", "Badge de estado" e "Iconografía".

**Reglas de specs terminadas que este spec sustituye:** 004 CA-1.2 y CA-2.1; 005 CA-1.2 a CA-1.5 (nombres, ítems y textos); 006 CA-1.2, CA-1.3, CA-2.1 y CA-2.2 (proyectos, estados y bloque destacado); 007 CA-1.2 y CA-1.3 (duración y logros); 008 CA-1.2 y CA-1.3 (estado de la ingeniería). Lo demás de esas specs sigue igual.

## Arquitectura

Toca CV, Contenido, Lógica e Interfaz. Respeta A-1 a A-5; sin cambios a `arquitectura.md`.

**Mínimo fijo:** M-1, no toca secretos. M-2, cambian los esquemas de contenido (CA-8). M-3, cambia el contenido del flujo principal (CA-10).

## Alcance

- `docs/cv.md`, `docs/cv.en.md` y las entradas de `src/content/` en ambos idiomas, con los textos de "Contenido".
- Iconos de las tecnologías nuevas.
- Dos estados nuevos: "En producción" y "Título en trámite".
- Orden de las experiencias y duración opcional.
- Bloque destacado de "Proyectos" con un solo proyecto.

## Fuera de alcance

- URL oficial del sitio (`site`, canónica, sitemap): spec 017.
- Hero, rol, ubicación, contacto, stack destacado, idiomas, navegación, footer e imágenes Open Graph: no cambian.
- Enlaces a proyectos o demos, descarga del CV y páginas de detalle.
- Subir el `.docx` al repo.
- Vulnerabilidades de dependencias (`docs/seguridad.md`, "Pendientes").

## Contenido

Los textos en inglés siguen el documento entregado; los de español son su traducción y se aprueban con este spec.

### Sobre mí

- **ES:** Ingeniero de Software en Digie e Ingeniero en Desarrollo y Gestión de Software (título en trámite), con experiencia práctica en el diseño de APIs REST modulares, arquitecturas en tiempo real orientadas a eventos y sistemas de bases de datos relacionales. Dominio de TypeScript, Node.js, PHP (Laravel 12) y Java / Spring Boot, con un fuerte enfoque en Clean Architecture, microservicios, desarrollo asistido por IA guiado por specs y trabajo en equipo ágil.
- **EN:** Software Engineer at Digie and Software Development and Management Engineer (degree conferral in progress), with hands-on experience designing modular REST APIs, real-time event-driven architectures and relational database systems. Proficient in TypeScript, Node.js, PHP (Laravel 12) and Java / Spring Boot, with a strong focus on Clean Architecture, microservices, spec-driven AI-assisted development and agile teamwork.

| Lista | ES | EN |
| ----- | -- | -- |
| Experiencia práctica | Diseño de APIs REST modulares · Arquitecturas en tiempo real orientadas a eventos · Sistemas de bases de datos relacionales | Designing modular REST APIs · Real-time event-driven architectures · Relational database systems |
| Enfoque | Clean Architecture · Microservicios · Desarrollo asistido por IA guiado por specs · Trabajo en equipo ágil | Clean Architecture · Microservices · Spec-driven AI-assisted development · Agile teamwork |

### Tecnologías

Siguen siendo 10 categorías, en el mismo orden y con la misma presentación. **En negritas, lo nuevo.**

| # | Categoría | Ítems |
| - | --------- | ----- |
| 1 | Lenguajes y fundamentos | Sin cambios (7) |
| 2 | Backend y web | Node.js, NestJS, Next.js, Express.js, **Hono**, Laravel 12, Spring Boot, **React**, **Astro**, Vite, **Tailwind CSS**, APIs REST, WebSockets, WebHooks |
| 3 | Desarrollo móvil | Sin cambios (2); el documento no la trae y se conserva |
| 4 | Bases de datos y caché | PostgreSQL, MySQL, Redis, **Cloudflare D1 (SQLite)**, **Drizzle ORM**, **Flyway** |
| 5 | **Cloud y DevOps** / **Cloud and DevOps** (antes "DevOps y herramientas") | Docker, Git, GitHub, **DigitalOcean**, **Cloudflare (Workers, D1, R2)**, **Azure App Service**, **Vercel**, Linux (UFW, Let's Encrypt) |
| 6 | Seguridad y pruebas | OAuth 2.0, JWT, **Laravel Sanctum**, **rate limiting**, **PHPUnit**, **Pest**, JUnit, **Vitest** |
| 8 | Arquitectura y prácticas | Clean Architecture, Hexagonal Architecture, **DDD**, monolitos modulares, microservicios, **desarrollo guiado por specs**, **versionado semántico**, metodologías ágiles (XP/Scrum) |

Las categorías 7, 9 y 10 son texto:

| # | ES | EN |
| - | -- | -- |
| 7 · Desarrollo asistido por IA | Lidero flujos de desarrollo asistido por IA centrados en la validación de arquitectura y el control de calidad: más allá de generar código, aplico el criterio para decidir qué generar, qué descartar y cómo verificarlo antes de integrarlo | I lead AI-assisted development workflows focused on architecture validation and quality control: going beyond code generation, I apply the judgment to decide what to generate, what to discard and how to verify it before integration |
| 9 · CI/CD | Pipelines de GitHub Actions que ejecutan pruebas, construyen imágenes Docker, las publican en GHCR y despliegan en Azure App Service | GitHub Actions pipelines that run tests, build Docker images, push them to GHCR and deploy to Azure App Service |
| 10 · Contenedores / entornos | Dockerfiles multi-stage y entornos multicontenedor con Docker Compose para desarrollo y producción | Multi-stage Dockerfiles and multi-container Docker Compose setups for development and production |

### Proyectos

Quedan 4. Salen "Real-Time Movement & Telemetry Tracking System", "Automated Event-Driven Integration API" y, por ahora, "DentissaApp — Auth Microservice", aunque el documento lo trae (decisión de Luisander al aprobar). DentissaApp queda sola en el bloque destacado y se muestra como "Finalizado", aunque el documento dice "in production". El documento no trae una línea de stack: la de esta tabla sale de sus textos, más Node.js, que ya estaba en el CV del sitio.

| # | Proyecto | Estado | Destacado | Stack |
| - | -------- | ------ | --------- | ----- |
| 1 | DentissaApp — Dental Practice Management Platform | Finalizado | Sí | Laravel 12, PostgreSQL, Redis, Laravel Queues, Laravel Sanctum, Brevo, DigitalOcean, Cloudflare, Cloudflare R2, PHPUnit, Pest, GitHub Actions |
| 2 | Refacciones Tortilleras — AI Function-Calling Parts Catalog | En producción | No | Cloudflare Workers, Hono, React, Cloudflare D1, Drizzle ORM, zod, MCP, OAuth |
| 3 | AI-Driven Development Plugins for Claude Code (ai-dd, odd) | En producción | No | Claude Code |
| 4 | Hardware Store Inventory Management API | Finalizado | No | Node.js, Express 5, PostgreSQL, JWT |

**1 · DentissaApp — Platform**

- ES: Diseñé un monolito modular con Laravel 12 y PostgreSQL, con capas Domain, Application e Infrastructure por módulo y autenticación SPA con Sanctum.
- ES: Implementé notificaciones asíncronas con Laravel Queues sobre Redis: correos con Brevo y mensajes automáticos de WhatsApp con Twilio (retirados después para cumplir los requisitos de privacidad de Meta).
- ES: Desplegué la plataforma en producción en DigitalOcean detrás de Cloudflare, con HTTPS (Let's Encrypt), firewall UFW y almacenamiento en Cloudflare R2; más de 200 archivos de pruebas con PHPUnit y Pest se ejecutan en GitHub Actions.
- EN: Designed a modular monolith in Laravel 12 and PostgreSQL with Domain, Application and Infrastructure layers per module and Sanctum SPA authentication.
- EN: Built async notifications with Redis-backed Laravel Queues: Brevo emails and automated WhatsApp messages via Twilio (later retired to comply with Meta's privacy requirements).
- EN: Deployed the platform to production on DigitalOcean behind Cloudflare with HTTPS (Let's Encrypt), a UFW firewall and Cloudflare R2 storage; 200+ PHPUnit and Pest test files run in GitHub Actions.

**2 · Refacciones Tortilleras**

- ES: Desarrollé, para un negocio familiar de refacciones con precios desactualizados, un catálogo y un panel de administración en Cloudflare Workers (Hono, React, D1, Drizzle, zod) sin costo de infraestructura; 74 archivos de pruebas.
- ES: Construí un servidor MCP remoto con OAuth: Claude busca refacciones aunque haya erratas y propone cambios de precio por lote, altas y bajas; el servidor hace los cálculos y nada cambia hasta que el administrador lo aprueba.
- EN: Developed, for a family parts business with outdated prices, a catalog and admin panel on Cloudflare Workers (Hono, React, D1, Drizzle, zod) at zero infrastructure cost; 74 test files.
- EN: Built a remote MCP server with OAuth: Claude searches parts despite typos and proposes batch price changes, new products and removals; the server does the math and nothing changes until the admin approves.

**3 · Plugins para Claude Code**

- ES: Creé dos plugins de Claude Code que llevan a los agentes de IA de un spec aprobado al plan, la revisión y una publicación aprobada por una persona, con registro del costo en tokens; odd se usa a diario en Digie.
- EN: Created two Claude Code plugins that take AI agents from an approved spec to plan, review and human-approved release, tracking token cost; odd is used daily at Digie.

**4 · Hardware Store Inventory Management API**

- ES: Lideré un equipo de 3 desarrolladores con metodología XP/Ágil que entregó una API REST completamente funcional en 2 semanas.
- ES: Diseñé el esquema de PostgreSQL y las capas en Express 5, con validación, rate limiting, roles y cookies JWT.
- EN: Led a 3-developer XP/Agile team that delivered a fully functional REST API in 2 weeks.
- EN: Designed the PostgreSQL schema and Express 5 layers, with validation, rate limiting, roles and JWT cookies.

### Experiencia

| # | Empresa | Puesto ES / EN | Periodo ES / EN | Duración |
| - | ------- | -------------- | --------------- | -------- |
| 1 | Digie (nueva) | Ingeniero de Software / Software Engineer | noviembre de 2026 – presente / November 2026 – Present | No se muestra |
| 2 | Syspyra Solutions | Sin cambios | Sin cambios (mayo – agosto de 2025) | Sin cambios (4 meses) |

**Digie** (cliente sin nombre, P-01)

- ES: Estoy desarrollando de principio a fin el sistema POS de un cliente (en curso), con un flujo guiado por specs y con revisiones de seguridad.
- ES: Integré Proyectos y Tareas en el ERP de la empresa, con reglas de costo de mano de obra por hora y de margen.
- EN: Building a client's POS system end to end (in progress) with a spec-driven, security-reviewed workflow.
- EN: Integrated Projects and Tasks into the company ERP, with hourly labor cost and margin rules.

**Syspyra Solutions:** se quita el logro de la sección de producto; los otros dos quedan igual en ambos idiomas.

### Formación

La ingeniería pasa de "En curso" a **"Título en trámite"** / **"Degree pending"**; conserva 2025 – 2026 y ya no lleva especialidad aparte. Su nombre correcto es "Ingeniería en Desarrollo y Gestión de Software" / "Software Development and Management Engineering" (decisión 004). La especialidad del TSU es "Desarrollo de Software Multiplataforma" / "Multiplatform Software Development".

## Datos

Sin base de datos. Cambios en `src/content/schemas.ts`:

- `projects`: estados `completed`, `in-progress` e `in-production`.
- `education`: estados `completed`, `in-progress` y `degree-pending`.
- `education`: `specialization` pasa a ser opcional.
- `experience`: `order` (entero positivo, obligatorio) y `duration` opcional.

En los CV, `*(en producción)*` / `*(in production)*` marca el estado, igual que hoy `*(en curso)*`.

## API

No aplica: el sitio no tiene API.

## Pantallas

Sin componentes ni animaciones nuevas, así que no hace falta `/design-spec`. Los **cambios al diseño** están en la decisión 003:

- **Bloque destacado:** con un solo proyecto, su card ocupa todo el ancho del panel y no hay conector. Con dos, se ve como hasta ahora.
- **Badge "En producción":** mismos tokens que "Finalizado". **Badge "Título en trámite":** mismos tokens que "En curso", sin halo.
- **Iconos:** logo de Simple Icons para Hono, React, Astro, Tailwind CSS, Cloudflare D1 (SQLite), Drizzle ORM, Flyway, DigitalOcean, Cloudflare, Vercel, Laravel Sanctum (Laravel) y Vitest. Simple Icons 16.31.0 no incluye Azure, PHPUnit ni Pest: Azure App Service lleva una nube de línea, `rate limiting` un medidor, y PHPUnit y Pest una marca de verificación.

Una experiencia sin duración no muestra el separador `·`.

## Reglas que valida el servidor

No aplica: no hay servidor. Los esquemas y las pruebas detienen el build o la CI.

## Seguridad

| Amenaza | Qué se exige aquí | Criterio |
| ------- | ----------------- | -------- |
| S-04 | Ni el `.docx` ni datos de contacto nuevos entran al repo | CA-11 |
| S-05 | Cada dato sale del documento o del CV vigente, igual en los dos idiomas | CA-1, CA-2 |
| S-06 | El cliente de Digie no se nombra sin confirmación | CA-11 |
| S-07 | Los iconos van en línea, sin recursos externos | CA-4 |

## Criterios de aceptación

- **CA-1:** Dado `docs/cv.md` y `docs/cv.en.md`, cuando se ejecutan las pruebas, entonces tienen las mismas categorías, proyectos, experiencias, titulaciones e idiomas, con el mismo número de ítems y logros, y los textos de "Contenido".
- **CA-2:** Dado `src/content/`, cuando se ejecutan las pruebas, entonces hay 10 categorías, 4 proyectos, 2 experiencias y 2 titulaciones por idioma, y cada entrada coincide con su CV.
- **CA-3:** Dada la sección "Sobre mí", cuando se genera el sitio, entonces muestra el resumen y las dos listas nuevas, cada punto aparece en el resumen y la descripción de la página es ese resumen.
- **CA-4:** Dada la sección "Tecnologías", cuando se genera el sitio en cada idioma, entonces sus 45 ítems con icono muestran un único SVG en línea con colores del sistema, y la categoría 5 se llama "Cloud y DevOps" / "Cloud and DevOps".
- **CA-5:** Dada la sección "Proyectos", cuando se genera el sitio, entonces muestra los 4 proyectos en el orden y con el estado de la tabla; DentissaApp va sola en el bloque destacado, a todo el ancho y sin conector, y ya no aparecen los tres retirados.
- **CA-6:** Dada la sección "Experiencia", cuando se genera el sitio, entonces Digie va antes que Syspyra por su campo `order`, sin duración ni separador suelto, y Syspyra conserva su duración y muestra dos logros. Dos experiencias con el mismo `order` detienen el build.
- **CA-7:** Dada la sección "Formación", cuando se genera el sitio, entonces la ingeniería muestra "Título en trámite" / "Degree pending" y el TSU "Finalizado" / "Completed".
- **CA-8:** Dados los esquemas, cuando una entrada trae un estado desconocido o propio de otra colección, o una experiencia sin `order`, entonces la validación falla; una experiencia sin `duration` y una titulación sin `specialization` son válidas.
- **CA-9:** Dados los estados nuevos, cuando se muestra su badge, entonces lleva texto visible en el idioma de la página, usa solo tokens existentes y ninguno de los dos tiene halo.
- **CA-10:** Dado el sitio generado, cuando una prueba recorre `/` y `/en/`, entonces en cada una encuentra hero, seis secciones enlazadas desde la navegación, Digie en la experiencia y el contacto en el footer, en su idioma.
- **CA-11:** Dado el repositorio y el sitio generado, cuando se buscan el nombre del cliente de Digie y archivos `.docx`, entonces no aparece ninguno fuera de los documentos internos del spec, y `profile` no tiene datos de contacto nuevos.
- **CA-12:** Dada la home en ambos idiomas a 390 px y 1440 px, cuando se revisa a mano, entonces ningún texto, etiqueta o card se desborda, y Lighthouse da ≥ 90 en las cuatro categorías.

## Pruebas

| Criterio | Prueba |
| -------- | ------ |
| CA-1 | `tests/content/cv-translation.test.ts`, `tests/content/entries.test.ts` |
| CA-2 | `tests/content/entries.test.ts` |
| CA-3 | `tests/content/entries.test.ts`, `tests/pages/` |
| CA-4 | `tests/lib/tech-icons.test.ts`, `tests/components/tech-stack-section.test.ts` |
| CA-5 | `tests/content/entries.test.ts`, `tests/components/projects-section.test.ts` y sus estilos, `tests/pages/` |
| CA-6 | `tests/components/experience-section.test.ts` y una prueba nueva de orden en `tests/lib/` |
| CA-7 | `tests/components/education-section.test.ts`, `tests/pages/` |
| CA-8 | `tests/content/schemas.test.ts` |
| CA-9 | `tests/components/status-badge.test.ts`, `tests/lib/status.test.ts`, `tests/lib/i18n.test.ts` |
| CA-10 | `tests/pages/` (amplía `home-en.test.ts` con el recorrido en español) |
| CA-11 | Búsqueda en la revisión de seguridad; `tests/content/schemas.test.ts` |
| CA-12 | A mano, en Chrome y con Lighthouse |

## Plan de tareas

Visto bueno de Luisander, 2026-12-14. Cada tarea empieza por su prueba en rojo y termina con `bun run test` y `bun run build` en verde, en su propio commit.

| Tarea | Archivos | Criterios | Riesgo | La hace | Depende de |
| ----- | -------- | --------- | ------ | ------- | ---------- |
| T1 · Estados nuevos | `src/content/schemas.ts`, `src/lib/status.ts`, `src/lib/i18n.ts`, `StatusBadge.astro` y sus pruebas | CA-8, CA-9 | Alto (contratos) | Sesión principal | — |
| T2 · Orden y duración opcional de la experiencia | `src/content/schemas.ts`, `src/lib/experience.ts` (nuevo), `ExperienceSection.astro`, `HomePage.astro`, `order` en la entrada de Syspyra y sus pruebas | CA-6, CA-8 | Alto (contratos) | Sesión principal | T1 |
| T3 · Bloque destacado con un solo proyecto | `ProjectsSection.astro` y sus pruebas | CA-5 | Medio | Sesión principal (pocas líneas) | — |
| T4 · Iconos de las tecnologías nuevas | `src/lib/tech-icons.ts`, `tests/lib/tech-icons.test.ts` | CA-4 | Medio | `odd:implementador`, en paralelo con T1 a T3 | — |
| T5 · CV y contenido en ambos idiomas | `docs/cv.md`, `docs/cv.en.md`, `src/content/`, `tests/content/` | CA-1 a CA-5, CA-7 | Alto (datos del CV) | Sesión principal | T1 a T4 |
| T6 · Recorrido del flujo principal en `/` y `/en/` | `tests/pages/` | CA-10 | Medio | Sesión principal | T5 |
| T7 · Documentos | `designs/000`, `005`, `006`, `007` y `008`, `docs/funcionamiento.md`, `docs/guia-tecnica.md` | — | Bajo | Sesión principal | T5 |
| T8 · Verificación final | Seguridad, revisión en Chrome y Lighthouse | CA-11, CA-12 y todos | Alto | Sesión principal | T6, T7 |

## Preguntas abiertas que lo afectan

- **P-01:** ¿se puede nombrar al cliente de Digie? Sigue abierta. Supuesto aprobado: no; se publica "el sistema POS de un cliente" y "el ERP de la empresa".
- **P-02:** respondida en la decisión 003: los plugins van "En producción".

## Notas de implementación

- **Pruebas:** 1204 pasan; tipos y build en verde. Todos los criterios tienen prueba, salvo CA-11 (búsqueda en la revisión de seguridad) y CA-12 (a mano).
- **CA-12:** sin desbordes a 390, 768, 1024 y 1440 px en ambos idiomas. Lighthouse móvil en local: 100 en las cuatro categorías en `/` y `/en/`, ya con las dependencias corregidas. Luisander confirmó la revisión visual el 2026-12-14.
- **Arquitectura:** respeta A-1 a A-5; sin cambios a `arquitectura.md`.
- **Diseño:** respeta el sistema, con los cambios de la decisión 003.
- **Seguridad:** S-04, S-05, S-06 y S-07 sin hallazgos en el código del cambio. S-08: los 12 avisos altos, anteriores al cambio, se corrigieron con `bun audit fix` y `bun dedupe` (sin él quedaban dos versiones de Vite y fallaban los tipos). Quedan 5 medios; ver "Pendientes" en `docs/seguridad.md`.
- **Cambios respecto al plan:** `devops-tools.md` pasa a `cloud-devops.md`. Con el Auth Microservice retirado, ningún contenido usa "En curso"; el estado se conserva.
- **Publicado:** 2026-12-14. Comprobado en producción: `/` y `/en/` con el contenido nuevo, la 404, el sitemap, `robots.txt` y las cabeceras de seguridad.

### Consumo

<!-- odd-consumo:rama:spec/016-cv-update -->
Rama `spec/016-cv-update` en este equipo (carril L, plugin odd 0.4.0). Lo actualizan solos los hooks de odd al terminar cada respuesta.

| Quién | Modelo | Respuestas | Entrada (sin caché + escritura) | Lectura de caché | Salida | Minutos activos | Costo estimado (USD) |
| ----- | ------ | ---------- | ------------------------------- | ---------------- | ------ | --------------- | -------------------- |
| Sesión principal | claude-opus-5-5 | 53 | 563,541 | 11,964,429 | 59,125 | 46 | $8.08 |
| odd:implementador: T4 tech stack icons | claude-sonnet-5-5 | 6 | 22,932 | 92,249 | 3,792 | 3 | $0.14 |
| **Total** | claude-opus-5-5 | 53 | 563,541 | 11,964,429 | 59,125 |  | $8.08 |
| **Total** | claude-sonnet-5-5 | 6 | 22,932 | 92,249 | 3,792 |  | $0.14 |

**Costo estimado total:** $8.22 (precios del 2026-12-14 de `.claude/odd-precios.json`).
<!-- odd-datos:{"tipo":"rama","rama":"spec/016-cv-update","carril":"L","version":"0.4.0","desde":"2026-12-14T16:24:50.849Z","respuestas":59,"entrada":136,"escrituraCache":586337,"lecturaCache":12056678,"salida":62917,"minutos":46,"costo":8.2220667,"porModelo":{"claude-opus-5-5":{"respuestas":53,"entrada":124,"escrituraCache":563417,"lecturaCache":11964429,"salida":59125},"claude-sonnet-5-5":{"respuestas":6,"entrada":12,"escrituraCache":22920,"lecturaCache":92249,"salida":3792}}} -->
<!-- /odd-consumo:rama:spec/016-cv-update -->

- **Tareas en paralelo:** T4 (subagente, 3.5 min) a la vez que T1 a T3.
- **Correcciones de la sesión principal a lo delegado:** 1, el contorno del icono de nube.
- **Vueltas de retrabajo:** 0
