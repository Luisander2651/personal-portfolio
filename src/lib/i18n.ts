/*
 * Interface texts of the site in each language (specs/015-i18n, "Textos de interfaz"): the only
 * place where they are written. Professional data stays in the content collections. Both
 * dictionaries have exactly the same keys (tests/lib/i18n.test.ts).
 */
import type { Locale } from './locale';
import type { EntryStatus } from './status';

/** The sections of the home, in page order. */
export const SECTION_KEYS = ['about', 'techStack', 'projects', 'experience', 'education', 'languages'] as const;

export type SectionKey = (typeof SECTION_KEYS)[number];

/** A section of the home: id of its anchor, text of its `h2` and text of its navigation link. */
export type SectionText = { anchor: string; title: string; navLabel: string };

export type UiText = {
  sections: Record<SectionKey, SectionText>;
  about: { practicalExperience: string; focus: string; fileName: string; fileLanguage: string };
  status: Record<EntryStatus, string>;
  nav: { label: string; menu: string };
  contact: { label: string; email: string; github: string; linkedin: string };
  /** The language selector: its accessible label, and the name and code of this language. */
  language: { label: string; name: string; code: string };
  /** The hero (docs/specs/019-hero.md): its actions, the local time, the photo and the console. */
  hero: {
    emailMe: string;
    viewProjects: string;
    localTime: string;
    photoAlt: string;
    consoleLabel: string;
    tryApi: string;
    route: string;
    send: string;
    goToSection: string;
  };
  notFound: { title: string; line: string; back: string };
};

/**
 * Anchors of the sections in each language: the correspondence between languages (CA-3.3). Kept
 * apart from the texts so that client scripts can import it without the whole dictionary.
 */
export const SECTION_ANCHORS: Record<Locale, Record<SectionKey, string>> = {
  es: {
    about: 'sobre-mi',
    techStack: 'tecnologias',
    projects: 'proyectos',
    experience: 'experiencia',
    education: 'formacion',
    languages: 'idiomas',
  },
  en: {
    about: 'about',
    techStack: 'tech-stack',
    projects: 'projects',
    experience: 'experience',
    education: 'education',
    languages: 'languages',
  },
};

const section = (locale: Locale, key: SectionKey, title: string, navLabel = title): SectionText => ({
  anchor: SECTION_ANCHORS[locale][key],
  title,
  navLabel,
});

export const UI: Record<Locale, UiText> = {
  es: {
    sections: {
      about: /* @__PURE__ */ section('es', 'about', 'Sobre mí'),
      techStack: /* @__PURE__ */ section('es', 'techStack', 'Tecnologías'),
      projects: /* @__PURE__ */ section('es', 'projects', 'Proyectos'),
      experience: /* @__PURE__ */ section('es', 'experience', 'Experiencia profesional', 'Experiencia'),
      education: /* @__PURE__ */ section('es', 'education', 'Formación'),
      languages: /* @__PURE__ */ section('es', 'languages', 'Idiomas'),
    },
    about: { practicalExperience: 'Experiencia práctica', focus: 'Enfoque', fileName: 'about.md', fileLanguage: 'markdown' },
    status: {
      completed: 'Finalizado',
      'in-progress': 'En curso',
      'in-production': 'En producción',
      'degree-pending': 'Título en trámite',
    },
    nav: { label: 'Principal', menu: 'Menú' },
    contact: { label: 'Contacto', email: 'Correo', github: 'GitHub', linkedin: 'LinkedIn' },
    language: { label: 'Idioma', name: 'Español', code: 'ES' },
    hero: {
      emailMe: 'Escríbeme',
      viewProjects: 'Ver proyectos',
      localTime: 'Hora local',
      photoAlt: 'Luis Mario en su escritorio, con código en el monitor',
      consoleLabel: 'API simulada',
      tryApi: 'Probar la API',
      route: 'Ruta de la API',
      send: 'Enviar',
      goToSection: 'Ir a la sección',
    },
    notFound: {
      title: 'Página no encontrada',
      line: 'La ruta que buscas no existe o se ha movido.',
      back: 'Volver al inicio',
    },
  },
  en: {
    sections: {
      about: /* @__PURE__ */ section('en', 'about', 'About me', 'About'),
      techStack: /* @__PURE__ */ section('en', 'techStack', 'Tech stack'),
      projects: /* @__PURE__ */ section('en', 'projects', 'Projects'),
      experience: /* @__PURE__ */ section('en', 'experience', 'Professional experience', 'Experience'),
      education: /* @__PURE__ */ section('en', 'education', 'Education'),
      languages: /* @__PURE__ */ section('en', 'languages', 'Languages'),
    },
    about: { practicalExperience: 'Hands-on experience', focus: 'Focus', fileName: 'about.md', fileLanguage: 'markdown' },
    status: {
      completed: 'Completed',
      'in-progress': 'In progress',
      'in-production': 'In production',
      'degree-pending': 'Degree pending',
    },
    nav: { label: 'Main', menu: 'Menu' },
    contact: { label: 'Contact', email: 'Email', github: 'GitHub', linkedin: 'LinkedIn' },
    language: { label: 'Language', name: 'English', code: 'EN' },
    hero: {
      emailMe: 'Email me',
      viewProjects: 'View projects',
      localTime: 'Local time',
      photoAlt: 'Luis Mario at his desk, with code on the monitor',
      consoleLabel: 'Mock API',
      tryApi: 'Try the API',
      route: 'API route',
      send: 'Send',
      goToSection: 'Go to the section',
    },
    notFound: {
      title: 'Page not found',
      line: "The page you're looking for doesn't exist or has been moved.",
      back: 'Back to home',
    },
  },
};

/** Path of the home page of a language. */
export function homePath(locale: Locale): string {
  return locale === 'en' ? '/en/' : '/';
}

/** The other language of the site. */
export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'es' : 'en';
}

/**
 * Destination of the language selector: the same section in the other language when a section
 * is active (`/#proyectos` → `/en/#projects`), else the start of the other home (CA-3.3).
 */
export function languageSwitchHref(from: Locale, activeAnchor: string | null): string {
  const to = otherLocale(from);
  const key = SECTION_KEYS.find((section) => SECTION_ANCHORS[from][section] === activeAnchor);
  return key ? `${homePath(to)}#${SECTION_ANCHORS[to][key]}` : homePath(to);
}
