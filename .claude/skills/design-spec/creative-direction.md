# Dirección creativa — personal-website

Decisiones fijadas con el usuario. Cambiarlas requiere petición explícita. Versión 2
(decisión 005, 2026-12-21): dirección "Backend en vivo", propuesta B.

## Estética
- **El portafolio se comporta como un sistema backend funcionando**: rutas `GET /seccion`,
  respuestas tipo API, consola, barra de estado, paleta de comandos.
- Fondo azul tinta, **ámbar** como luz y acento (lámpara de escritorio), verde solo para
  "vivo o correcto" (en producción, 200 OK, disponible), azul claro para lo técnico.
- Tipografía: una sans expresiva para contenido y titulares (Bricolage Grotesque) y una
  monospace para todo lo técnico (JetBrains Mono).
- Sistema de diseño: `designs/000-design-system/design-v2.md` (vigente desde el spec 018).

## Intensidad de movimiento
- **Protagonista pero controlada**: un momento protagonista por página (en la home, la
  entrada del hero); el resto usa reveals y microinteracciones. El contenido siempre es lo
  principal.

## Hero
- **Nombre, foto y consola de API**: el nombre sube palabra por palabra, la foto (4:5) se
  revela y se inclina con el cursor, y una consola permite pedir `GET /perfil`, `/stack`,
  `/proyectos` o escribir una ruta; la respuesta sale de los datos reales de `docs/cv.md`.

## Recursos firma
- **Consola y rutas**: respuestas JSON con los datos reales, 404 con estilo de API.
- **Arquitectura 3D** de un proyecto (Three.js, decisión 006), con alternativa plana.
- **Demos que se reproducen al verse** (chat MCP de Refacciones) y **videos reales** de los
  proyectos (decisión 008).
- **Tabla de uso** tecnología ↔ proyecto que se iluminan entre sí.
- **Paleta de comandos** (`Ctrl K` / `⌘K`) y **barra de estado** con hora local.
- **Easter egg**: mensaje ASCII en la consola del navegador para quien abra DevTools.

## Navegación y scroll
- **Reveals al hacer scroll** (fade / slide / zoom al entrar en viewport).
- **View Transitions entre páginas**: el título del proyecto en la home se transforma en el
  título de su caso de estudio.

## Tecnología de animación
- Prioridad: CSS → View Transitions de Astro → Web Animations API → **Motion** solo si una
  spec demuestra que lo anterior no basta (constitución §3). Three.js solo en la isla de
  arquitectura.

## Prioridades ante conflicto
- **Rendimiento y accesibilidad ganan** sobre cualquier efecto. Lighthouse ≥ 90 se
  mantiene; el efecto se simplifica o se difiere.
- Con `prefers-reduced-motion: reduce` se muestra una versión estática igual de cuidada,
  nunca una versión rota o vacía.
- En dispositivos táctiles, los efectos dependientes del cursor tienen alternativa.
