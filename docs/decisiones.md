# Decisiones

Registro de las decisiones de negocio y de arquitectura. Cada una lleva número, fecha y quién la tomó. Una decisión no se borra: si otra la cambia, la nueva dice cuál cambia. Las anteriores a odd están en el registro de cada spec de `specs/` y en `docs/constitution.md`.

Formato de cada decisión:

```markdown
## NNN — Título corto (AAAA-MM-DD)

Decidió: …

- **Qué se decidió:** …
- **Por qué:** el problema que resuelve o lo que mejora.
- **Alternativas descartadas:** cuáles y por qué.
- **Qué cambia:** respecto a una decisión anterior (cuál) y qué documentos se actualizaron.
- **Para quien no programa:** en palabras simples, qué se nota (o "nada visible").
```

## 001 — Se trabaja con el plugin odd, perfil production (2026-12-14)

Decidió: Luisander.

- **Qué se decidió:** los cambios entran por `/odd:cambio`, que los clasifica en cuatro carriles (XS, S, M y L). Perfil **production**, con delegación en specs L. Los specs nuevos van en `docs/specs/` desde el 016; `specs/`, `plans/` y `designs/` 001–015 quedan como historial. Son riesgo alto los datos del CV y contacto, la URL y el SEO, y el despliegue.
- **Por qué:** el flujo anterior pedía spec, diseño y plan para todo; con carriles, un arreglo chico no paga esa ceremonia.
- **Alternativas descartadas:** mover las 15 specs a `docs/specs/` (diff grande sin beneficio); conservar las skills locales junto a odd (dos flujos a la vez); perfil mvp (el sitio ya está publicado y tiene CI).
- **Qué cambia:** se quitan las skills `spec`, `plan-spec` e `implement`, y sus reglas propias pasan a `.claude/odd.md`. `design-spec` se conserva, adaptada. Cambian `AGENTS.md`, el §2 de la constitución y el aviso inicial de `docs/workflow.md`.
- **Para quien no programa:** nada visible; el repo explica qué se hizo y por qué.

## 002 — Fusionar a main publica a producción (2026-12-14)

Decidió: Luisander.

- **Qué se decidió:** Vercel sigue publicando cada cambio que llega a `main`. Todo entra por PR y su vista previa hace de staging. `/odd:publicar` crea la versión, las notas y la tag como registro.
- **Por qué:** es como ya funciona y basta para un sitio estático, que se revierte en segundos desde Vercel.
- **Alternativas descartadas:** publicar solo al subir una tag (exige cambiar Vercel y la CI).
- **Qué cambia:** las revisiones previas a publicar se hacen antes de fusionar el PR (`docs/deploy.md`).
- **Para quien no programa:** nada visible.

## 003 — Contenido y cambios al diseño del spec 016 (2026-12-14)

Decidió: Luisander.

- **Qué se decidió:** el sitio se actualiza con el CV nuevo. DentissaApp se muestra como "Finalizado" y el Auth Microservice se retira por ahora; también salen telemetría y la API de eventos. Se conserva Desarrollo móvil. Los plugins ai-dd y odd van "En producción". El cliente de Digie no se nombra mientras P-01 siga abierta.
- **Cambio al diseño:** badges "En producción" (tokens de "Finalizado") y "Título en trámite" (tokens de "En curso", sin halo); iconos de línea nuevos (nube, medidor y marca de verificación) para tecnologías sin logo en Simple Icons; bloque destacado de un solo proyecto a todo el ancho y sin conector.
- **Por qué:** el sitio todavía presenta al autor como estudiante y no menciona su trabajo actual.
- **Alternativas descartadas:** conservar los proyectos que el CV nuevo no trae; mostrar DentissaApp "En producción", como dice el documento.
- **Qué cambia:** el spec 016 sustituye las reglas de las specs 004 a 008 que cita. Los documentos de diseño se actualizan al implementarlo.
- **Para quien no programa:** el sitio muestra el trabajo, los proyectos y las tecnologías actuales.

## 004 — Nombre correcto de las titulaciones (2026-12-14)

Decidió: Luisander.

- **Qué se decidió:** el título es Ingeniero en Desarrollo y Gestión de Software. En inglés, "Software Development and Management Engineering". La especialidad "Desarrollo de Software Multiplataforma" es del TSU, no de la ingeniería, que queda sin especialidad aparte. Además, de los dos plugins solo odd se usa a diario en Digie.
- **Por qué:** el CV entregado y el sitio decían "Tecnologías de la Información", con las especialidades cruzadas, y que los dos plugins se usaban en Digie.
- **Alternativas descartadas:** ninguna; es una corrección de un dato.
- **Qué cambia:** sustituye los nombres que fijaba la spec 008 (CA-1.3) y hace opcional la especialidad. Cambian el resumen y la sección "Formación" en ambos idiomas.
- **Para quien no programa:** el sitio muestra los nombres correctos de los títulos.
