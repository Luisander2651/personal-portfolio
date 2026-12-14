# Arquitectura

Cómo se divide el sitio en piezas, qué puede usar a qué y cómo fluyen los casos principales. Describe el sistema **real**: un cambio que mueve un límite, agrega un componente o cambia un flujo actualiza este documento y lleva su decisión en `docs/decisiones.md`.

## 1. Vista general

Sitio estático: todo se genera en el build y Vercel sirve archivos. No hay servidor propio ni base de datos.

```mermaid
flowchart LR
  autor([Autor]) --> cv[docs/cv.md y cv.en.md]
  cv -->|a mano, con pruebas| sitio[Build de Astro]
  sitio --> vercel[(Vercel)]
  vercel --> visitante([Visitante])
```

## 2. Componentes

| Componente | Qué hace | Dónde vive | Datos que posee | Secciones de `funcionamiento.md` |
| ---------- | -------- | ---------- | --------------- | -------------------------------- |
| CV | Fuente de los datos profesionales | `docs/cv.md`, `docs/cv.en.md` | Todos los datos del autor | §4 |
| Contenido | Copia estructurada y validada del CV | `src/content/`, `src/content.config.ts` | Entradas por idioma | §4 |
| Lógica | Orden, agrupación, formato, idioma, SEO e iconos | `src/lib/` | Textos de interfaz y trazados de iconos | §5 a §8 |
| Interfaz | Secciones, navegación, footer y scripts de cliente | `src/components/`, `src/layouts/` | Ninguno | §5 a §10 |
| Rutas | Una página por idioma, 404, sitemap y robots | `src/pages/` | Ninguno | §3, §8, §9 |
| Diseño | Tokens y estilos base | `designs/`, `src/styles/` | Tokens | §10 |
| Publicación | Pruebas en cada cambio, build y cabeceras | `.github/workflows/ci.yml`, `vercel.json` | Ninguno | — |

## 3. Capas y reglas de dependencia

```mermaid
flowchart TD
  paginas[Páginas] --> home[HomePage y 404]
  paginas --> logica[Lógica en src/lib]
  home --> coleccion[(Colecciones)]
  home --> secciones[Componentes]
  home --> logica
  secciones --> logica
```

- **A-1:** `src/lib/` no importa componentes, páginas ni `astro:content`: son funciones puras que reciben datos.
- **A-2:** solo `HomePage.astro` y `404.astro` leen colecciones; los demás componentes reciben los datos por props.
- **A-3:** ningún dato profesional o de contacto está escrito en `src/lib/`, `src/components/`, `src/layouts/` ni `src/pages/`. Los textos de interfaz viven solo en `src/lib/i18n.ts`.
- **A-4:** toda entrada nueva de `src/content/` existe en los dos idiomas y coincide con su CV.
- **A-5:** las URL absolutas del sitio se derivan de `site` (`astro.config.mjs`).

## 4. Flujos principales

### 4.1 Del CV a la página

```mermaid
sequenceDiagram
  participant CV as docs/cv.md y cv.en.md
  participant C as src/content
  participant H as HomePage
  participant S as Sección
  CV->>C: se copia a mano
  Note over CV,C: tests/content comprueba que coinciden
  C->>H: entradas validadas con schemas.ts
  H->>H: filtra por idioma y ordena con src/lib
  H->>S: props
```

### 4.2 Publicación

El PR dispara la CI y una vista previa; al fusionar a `main`, Vercel construye y publica. Detalle en [deploy.md](deploy.md).

## 5. Integraciones

| Servicio | Para qué | Cómo | Secretos | Límites | Si falla |
| -------- | -------- | ---- | -------- | ------- | -------- |
| Vercel | Construir y servir el sitio | Conectado al repositorio de GitHub | Ninguno en el repo | Los del plan contratado (por confirmar) | Sigue publicada la versión anterior |
| GitHub Actions | Tests y build por PR y por push a `main` | `.github/workflows/ci.yml` | Ninguno | — | Avisa; no detiene a Vercel |
| Google Fonts | Descargar Geist durante el build | API de fuentes de Astro | Ninguno | — | El build puede fallar si la fuente no está en caché; el visitante nunca se conecta a Google |

## 6. Despliegue

Un solo entorno de producción en Vercel y una vista previa por PR. Los archivos con hash (`/_astro/`) se guardan en caché un año; las cabeceras de seguridad están en `vercel.json`.

## 7. Decisiones de arquitectura

- 002: fusionar a `main` publica a producción.
- Anteriores a odd: `docs/constitution.md` y el registro de decisiones de las specs 001, 012, 014 y 015.
