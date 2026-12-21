/*
 * Datos del portafolio (tomados de docs/cv.md del proyecto PersonalPortfolio).
 * Es el único lugar donde viven los textos profesionales.
 */

export const profile = {
  name: 'Luis Mario Gutiérrez Valdovinos',
  shortName: 'Luis Mario',
  role: 'Ingeniero de Software Backend / Full Stack',
  location: 'Estado de México, México',
  timeZone: 'America/Mexico_City',
  email: 'luisander.dev@gmail.com',
  github: 'https://github.com/Luisander2651',
  linkedin: 'https://www.linkedin.com/in/luis-mario-gutierrez-valdovinos-6998a6357',
  intro:
    'Ingeniero de software backend y full stack. Diseño APIs, sistemas en tiempo real y arquitecturas que se pueden mantener. Hoy construyo un sistema POS de punta a punta en Digie.',
  summary:
    'Ingeniero de Software en Digie e Ingeniero en Desarrollo y Gestión de Software (título en trámite), con experiencia práctica en el diseño de APIs REST modulares, arquitecturas en tiempo real orientadas a eventos y sistemas de bases de datos relacionales. Dominio de TypeScript, Node.js, PHP (Laravel 12) y Java / Spring Boot, con un fuerte enfoque en Clean Architecture, microservicios, desarrollo asistido por IA guiado por specs y trabajo en equipo ágil.',
};

export type Status = 'Finalizado' | 'En producción' | 'En curso' | 'Título en trámite';

export type Project = {
  slug: string;
  name: string;
  fullName: string;
  status: Status;
  lead: string;
  facts: [string, string][];
  achievements: string[];
  stack: string[];
  caseStudy: boolean;
};

export const projects: Project[] = [
  {
    slug: 'dentissaapp',
    name: 'DentissaApp',
    fullName: 'DentissaApp — Dental Practice Management Platform',
    status: 'Finalizado',
    lead: 'Plataforma para la gestión de consultorios dentales, con notificaciones automáticas y en producción detrás de Cloudflare.',
    facts: [
      ['Arquitectura', 'Monolito modular con capas Domain, Application e Infrastructure por módulo'],
      ['Asíncrono', 'Laravel Queues sobre Redis para los correos con Brevo'],
      ['Pruebas', 'Más de 200 archivos con PHPUnit y Pest en GitHub Actions'],
      ['Producción', 'DigitalOcean detrás de Cloudflare, con HTTPS, UFW y R2'],
    ],
    achievements: [
      'Diseñé un monolito modular con Laravel 12 y PostgreSQL, con capas Domain, Application e Infrastructure por módulo y autenticación SPA con Sanctum.',
      'Implementé notificaciones asíncronas con Laravel Queues sobre Redis: correos con Brevo y mensajes automáticos de WhatsApp con Twilio (retirados después para cumplir los requisitos de privacidad de Meta).',
      "Desplegué la plataforma en producción en DigitalOcean detrás de Cloudflare, con HTTPS (Let's Encrypt), firewall UFW y almacenamiento en Cloudflare R2; más de 200 archivos de pruebas con PHPUnit y Pest se ejecutan en GitHub Actions.",
    ],
    stack: ['Laravel 12', 'PostgreSQL', 'Redis', 'Laravel Queues', 'Laravel Sanctum', 'Brevo', 'DigitalOcean', 'Cloudflare', 'Cloudflare R2', 'PHPUnit', 'Pest', 'GitHub Actions'],
    caseStudy: true,
  },
  {
    slug: 'refacciones',
    name: 'Refacciones Tortilleras',
    fullName: 'Refacciones Tortilleras — AI Function-Calling Parts Catalog',
    status: 'En producción',
    lead: 'Catálogo y panel para un negocio familiar con precios desactualizados. Claude busca refacciones aunque haya erratas y propone cambios por lote; el servidor hace los cálculos y nada cambia sin aprobación.',
    facts: [
      ['Infraestructura', 'Cloudflare Workers y D1, sin costo de infraestructura'],
      ['IA', 'Servidor MCP remoto con OAuth'],
      ['Pruebas', '74 archivos de pruebas'],
    ],
    achievements: [
      'Desarrollé, para un negocio familiar de refacciones con precios desactualizados, un catálogo y un panel de administración en Cloudflare Workers (Hono, React, D1, Drizzle, zod) sin costo de infraestructura; 74 archivos de pruebas.',
      'Construí un servidor MCP remoto con OAuth: Claude busca refacciones aunque haya erratas y propone cambios de precio por lote, altas y bajas; el servidor hace los cálculos y nada cambia hasta que el administrador lo aprueba.',
    ],
    stack: ['Cloudflare Workers', 'Hono', 'React', 'Cloudflare D1', 'Drizzle ORM', 'zod', 'MCP', 'OAuth'],
    caseStudy: true,
  },
  {
    slug: 'plugins',
    name: 'Plugins de Claude Code (ai-dd, odd)',
    fullName: 'AI-Driven Development Plugins for Claude Code (ai-dd, odd)',
    status: 'En producción',
    lead: 'Llevan a los agentes de IA de un spec aprobado al plan, la revisión y una publicación aprobada por una persona, con registro del costo en tokens. odd se usa a diario en Digie.',
    facts: [],
    achievements: [
      'Creé dos plugins de Claude Code que llevan a los agentes de IA de un spec aprobado al plan, la revisión y una publicación aprobada por una persona, con registro del costo en tokens; odd se usa a diario en Digie.',
    ],
    stack: ['Claude Code'],
    caseStudy: false,
  },
  {
    slug: 'inventario',
    name: 'API de inventario para ferretería',
    fullName: 'Hardware Store Inventory Management API',
    status: 'Finalizado',
    lead: 'Lideré un equipo de 3 personas con XP que entregó la API REST en 2 semanas: esquema en PostgreSQL, capas en Express 5, roles, rate limiting y cookies JWT.',
    facts: [],
    achievements: [
      'Lideré un equipo de 3 desarrolladores con metodología XP/Ágil que entregó una API REST completamente funcional en 2 semanas.',
      'Diseñé el esquema de PostgreSQL y las capas en Express 5, con validación, rate limiting, roles y cookies JWT.',
    ],
    stack: ['Node.js', 'Express 5', 'PostgreSQL', 'JWT'],
    caseStudy: false,
  },
];

/** Columnas de la tabla "dónde he usado cada tecnología". */
export const usageColumns = ['DentissaApp', 'Refacciones', 'Inventario', 'Plugins'];
export const usageSlugs = ['dentissaapp', 'refacciones', 'inventario', 'plugins'];
export const usage: [string, number[]][] = [
  ['Laravel 12', [1, 0, 0, 0]],
  ['PostgreSQL', [1, 0, 1, 0]],
  ['Redis', [1, 0, 0, 0]],
  ['GitHub Actions', [1, 0, 0, 0]],
  ['Cloudflare Workers', [0, 1, 0, 0]],
  ['Hono', [0, 1, 0, 0]],
  ['React', [0, 1, 0, 0]],
  ['Drizzle ORM', [0, 1, 0, 0]],
  ['Node.js', [0, 0, 1, 0]],
  ['Express 5', [0, 0, 1, 0]],
  ['JWT', [0, 0, 1, 0]],
  ['Claude Code', [0, 0, 0, 1]],
];

export const alsoWith: [string, string][] = [
  ['Lenguajes', 'TypeScript, JavaScript, PHP, Java, Python, C++, SQL'],
  ['Backend y web', 'NestJS, Next.js, Spring Boot, Astro, Vite, Tailwind CSS, WebSockets, WebHooks'],
  ['Datos', 'MySQL, Cloudflare D1, Flyway'],
  ['Nube', 'Docker, DigitalOcean, Azure App Service, Vercel, Linux'],
  ['Seguridad y pruebas', 'OAuth 2.0, Laravel Sanctum, rate limiting, JUnit, Vitest'],
  ['Móvil', 'Android nativo (Java, Kotlin), Ionic'],
  ['Arquitectura', 'Clean y Hexagonal Architecture, DDD, monolitos modulares, microservicios, desarrollo guiado por specs'],
];

export const skillsFull: [string, string][] = [
  ['Lenguajes y fundamentos', 'TypeScript, JavaScript, PHP, Java, Python, C++, SQL'],
  ['Backend y web', 'Node.js, NestJS, Next.js, Express.js, Hono, Laravel 12, Spring Boot, React, Astro, Vite, Tailwind CSS, APIs REST, WebSockets, WebHooks'],
  ['Desarrollo móvil', 'Android nativo (Java, Kotlin), Ionic'],
  ['Bases de datos y caché', 'PostgreSQL, MySQL, Redis, Cloudflare D1 (SQLite), Drizzle ORM, Flyway'],
  ['Cloud y DevOps', "Docker, Git, GitHub, DigitalOcean, Cloudflare (Workers, D1, R2), Azure App Service, Vercel, Linux (UFW, Let's Encrypt)"],
  ['Seguridad y pruebas', 'OAuth 2.0, JWT, Laravel Sanctum, rate limiting, PHPUnit, Pest, JUnit, Vitest'],
  ['Desarrollo asistido por IA', 'Lidero flujos de desarrollo asistido por IA centrados en la validación de arquitectura y el control de calidad: decido qué generar, qué descartar y cómo verificarlo antes de integrarlo.'],
  ['Arquitectura y prácticas', 'Clean Architecture, Hexagonal Architecture, DDD, monolitos modulares, microservicios, desarrollo guiado por specs, versionado semántico, metodologías ágiles (XP/Scrum)'],
  ['CI/CD', 'Pipelines de GitHub Actions que ejecutan pruebas, construyen imágenes Docker, las publican en GHCR y despliegan en Azure App Service'],
  ['Contenedores / entornos', 'Dockerfiles multi-stage y entornos multicontenedor con Docker Compose para desarrollo y producción'],
];

export type Job = { date: string; period: string; company: string; role: string; items: string[]; current: boolean };
export const experience: Job[] = [
  {
    date: '2026-11 → hoy',
    period: 'noviembre de 2026 – presente',
    company: 'Digie',
    role: 'Ingeniero de Software',
    items: [
      'Desarrollo de principio a fin el sistema POS de un cliente, con un flujo guiado por specs y revisiones de seguridad.',
      'Integré Proyectos y Tareas en el ERP de la empresa, con reglas de costo de mano de obra por hora y de margen.',
    ],
    current: true,
  },
  {
    date: '2025-05 → 2025-08',
    period: 'mayo – agosto de 2025 (4 meses)',
    company: 'Syspyra Solutions',
    role: 'Webmaster (prácticas, 4 meses)',
    items: [
      'Mantuve y optimicé plataformas web corporativas, con funcionalidades a medida que mejoraron la estructura del sitio y la navegación.',
      'Redacté documentación técnica y guías de APIs para los equipos internos, agilizando la incorporación de personal y el mantenimiento.',
    ],
    current: false,
  },
];

export const education = [
  { degree: 'Ingeniería en Desarrollo y Gestión de Software', years: '2025–2026', status: 'Título en trámite' as Status },
  { degree: 'TSU en Tecnologías de la Información', detail: 'Desarrollo de Software Multiplataforma', years: '2023–2025', status: 'Finalizado' as Status },
];
export const school = 'UTCGG, Universidad Tecnológica de la Costa Grande de Guerrero';

export const languages = [
  { name: 'Español', level: 'Lengua materna' },
  { name: 'Inglés', level: 'Profesional, B2' },
];

export const sections = [
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'stack', label: 'Stack' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'contacto', label: 'Contacto' },
];
