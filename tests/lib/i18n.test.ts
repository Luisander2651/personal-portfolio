import { describe, expect, it } from 'vitest';
import { SECTION_KEYS, UI, homePath, languageSwitchHref, otherLocale } from '../../src/lib/i18n';

type Tree = string | readonly Tree[] | { readonly [key: string]: Tree };

/** Paths of every leaf of a dictionary ("sections.about.title"). */
const leafPaths = (tree: Tree, prefix = ''): string[] =>
  typeof tree === 'string'
    ? [prefix]
    : Object.entries(tree).flatMap(([key, value]) => leafPaths(value as Tree, prefix ? `${prefix}.${key}` : key));

const leafValues = (tree: Tree): string[] =>
  typeof tree === 'string' ? [tree] : Object.values(tree).flatMap((value) => leafValues(value as Tree));

const libSources = import.meta.glob('/src/lib/*.ts', { eager: true, query: '?raw', import: 'default' }) as Record<
  string,
  string
>;

describe('UI dictionaries', () => {
  it('have exactly the same keys in Spanish and English', () => {
    expect(leafPaths(UI.en).sort()).toEqual(leafPaths(UI.es).sort());
  });

  it('have no empty value', () => {
    for (const value of [...leafValues(UI.es), ...leafValues(UI.en)]) expect(value.trim()).not.toBe('');
  });

  it('describe the six sections in page order', () => {
    expect(SECTION_KEYS).toEqual(['about', 'techStack', 'projects', 'experience', 'education', 'languages']);
    for (const locale of ['es', 'en'] as const) expect(Object.keys(UI[locale].sections)).toEqual(SECTION_KEYS);
  });

  it('keep the Spanish anchors, headings and navigation labels of the earlier specs', () => {
    expect(SECTION_KEYS.map((key) => UI.es.sections[key])).toEqual([
      { anchor: 'sobre-mi', title: 'Sobre mí', navLabel: 'Sobre mí' },
      { anchor: 'tecnologias', title: 'Tecnologías', navLabel: 'Tecnologías' },
      { anchor: 'proyectos', title: 'Proyectos', navLabel: 'Proyectos' },
      { anchor: 'experiencia', title: 'Experiencia profesional', navLabel: 'Experiencia' },
      { anchor: 'formacion', title: 'Formación', navLabel: 'Formación' },
      { anchor: 'idiomas', title: 'Idiomas', navLabel: 'Idiomas' },
    ]);
  });

  it('use the English anchors, headings and navigation labels of the spec (CA-1.1, CA-1.2)', () => {
    expect(SECTION_KEYS.map((key) => UI.en.sections[key])).toEqual([
      { anchor: 'about', title: 'About me', navLabel: 'About' },
      { anchor: 'tech-stack', title: 'Tech stack', navLabel: 'Tech stack' },
      { anchor: 'projects', title: 'Projects', navLabel: 'Projects' },
      { anchor: 'experience', title: 'Professional experience', navLabel: 'Experience' },
      { anchor: 'education', title: 'Education', navLabel: 'Education' },
      { anchor: 'languages', title: 'Languages', navLabel: 'Languages' },
    ]);
  });

  it('translate the interface texts of the spec table (CA-1.3)', () => {
    expect(UI.es.about).toMatchObject({ practicalExperience: 'Experiencia práctica', focus: 'Enfoque' });
    expect(UI.en.about).toMatchObject({ practicalExperience: 'Hands-on experience', focus: 'Focus' });
    expect(UI.es.status).toEqual({
      completed: 'Finalizado',
      'in-progress': 'En curso',
      'in-production': 'En producción',
      'degree-pending': 'Título en trámite',
    });
    expect(UI.en.status).toEqual({
      completed: 'Completed',
      'in-progress': 'In progress',
      'in-production': 'In production',
      'degree-pending': 'Degree pending',
    });
    expect(UI.es.nav).toEqual({ label: 'Principal', menu: 'Menú' });
    expect(UI.en.nav).toEqual({ label: 'Main', menu: 'Menu' });
    expect(UI.es.contact).toMatchObject({ label: 'Contacto', email: 'Correo' });
    expect(UI.en.contact).toMatchObject({ label: 'Contact', email: 'Email' });
    expect(UI.es.language).toEqual({ label: 'Idioma', name: 'Español', code: 'ES' });
    expect(UI.en.language).toEqual({ label: 'Language', name: 'English', code: 'EN' });
  });

  it('hold the texts of the bilingual 404 page (CA-5.1)', () => {
    expect(UI.es.notFound).toEqual({
      title: 'Página no encontrada',
      line: 'La ruta que buscas no existe o se ha movido.',
      back: 'Volver al inicio',
    });
    expect(UI.en.notFound).toEqual({
      title: 'Page not found',
      line: "The page you're looking for doesn't exist or has been moved.",
      back: 'Back to home',
    });
  });

  it('keep the decorative code texts identical in both languages', () => {
    expect([UI.es.about.fileName, UI.es.about.fileLanguage]).toEqual(['about.md', 'markdown']);
    expect([UI.en.about.fileName, UI.en.about.fileLanguage]).toEqual(['about.md', 'markdown']);
  });

  // docs/specs/019-hero.md, S-10: the console says it is simulated, in both languages.
  it('label the hero console as a mock API', () => {
    expect(UI.es.hero.consoleLabel).toBe('API simulada');
    expect(UI.en.hero.consoleLabel).toBe('Mock API');
  });

  it('is the only module of src/lib that holds interface texts', () => {
    const texts = [...leafValues(UI.es), ...leafValues(UI.en)].filter(
      // Section keys like `about` are identifiers that some anchors share, not interface texts.
      (text) => text.length > 3 && !['GitHub', 'LinkedIn'].includes(text) && !(SECTION_KEYS as readonly string[]).includes(text),
    );
    for (const [path, source] of Object.entries(libSources)) {
      if (path.endsWith('/i18n.ts')) continue;
      for (const text of texts) {
        expect(source.includes(`'${text}'`) || source.includes(`"${text}"`), `${path}: ${text}`).toBe(false);
      }
    }
  });
});

describe('language switch', () => {
  it('serves Spanish at / and English at /en/', () => {
    expect(homePath('es')).toBe('/');
    expect(homePath('en')).toBe('/en/');
    expect(otherLocale('es')).toBe('en');
    expect(otherLocale('en')).toBe('es');
  });

  it('maps every section anchor to the same section in the other language (CA-3.3)', () => {
    SECTION_KEYS.forEach((key) => {
      expect(languageSwitchHref('es', UI.es.sections[key].anchor)).toBe(`/en/#${UI.en.sections[key].anchor}`);
      expect(languageSwitchHref('en', UI.en.sections[key].anchor)).toBe(`/#${UI.es.sections[key].anchor}`);
    });
    expect(languageSwitchHref('es', 'proyectos')).toBe('/en/#projects');
    expect(languageSwitchHref('en', 'projects')).toBe('/#proyectos');
  });

  it('leads to the start of the other home without an active section or with an unknown one', () => {
    expect(languageSwitchHref('es', null)).toBe('/en/');
    expect(languageSwitchHref('en', null)).toBe('/');
    expect(languageSwitchHref('es', 'projects')).toBe('/en/');
  });
});
