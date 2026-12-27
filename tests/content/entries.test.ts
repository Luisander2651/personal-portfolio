import { describe, expect, it } from 'vitest';
import cvEsSource from '../../docs/cv.md?raw';
import cvEnSource from '../../docs/cv.en.md?raw';
import {
  educationSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
  skillSchema,
} from '../../src/content/schemas';

type MarkdownEntry = {
  frontmatter: Record<string, unknown>;
  rawContent: () => string;
};

type Frontmatter = Record<string, any>;

type Entry = { path: string; file: string; data: Frontmatter; body: string };

const entriesOf = (modules: Record<string, unknown>): Entry[] =>
  Object.entries(modules as Record<string, MarkdownEntry>).map(([path, module]) => ({
    path,
    file: path.slice(path.lastIndexOf('/') + 1),
    data: module.frontmatter as Frontmatter,
    body: module.rawContent().replace(/\r\n/g, '\n').trim(),
  }));

/*
 * Every entry exists in Spanish (src/content/<collection>/*.md, from docs/cv.md) and in English
 * (src/content/<collection>/en/*.md, from docs/cv.en.md), specs/015-i18n CA-2.3.
 */
const collections = {
  profile: {
    schema: profileSchema,
    count: 1,
    es: entriesOf(import.meta.glob('/src/content/profile/*.md', { eager: true })),
    en: entriesOf(import.meta.glob('/src/content/profile/en/*.md', { eager: true })),
  },
  skills: {
    schema: skillSchema,
    count: 10,
    es: entriesOf(import.meta.glob('/src/content/skills/*.md', { eager: true })),
    en: entriesOf(import.meta.glob('/src/content/skills/en/*.md', { eager: true })),
  },
  projects: {
    schema: projectSchema,
    count: 4,
    es: entriesOf(import.meta.glob('/src/content/projects/*.md', { eager: true })),
    en: entriesOf(import.meta.glob('/src/content/projects/en/*.md', { eager: true })),
  },
  experience: {
    schema: experienceSchema,
    count: 2,
    es: entriesOf(import.meta.glob('/src/content/experience/*.md', { eager: true })),
    en: entriesOf(import.meta.glob('/src/content/experience/en/*.md', { eager: true })),
  },
  education: {
    schema: educationSchema,
    count: 2,
    es: entriesOf(import.meta.glob('/src/content/education/*.md', { eager: true })),
    en: entriesOf(import.meta.glob('/src/content/education/en/*.md', { eager: true })),
  },
};

type Locale = 'es' | 'en';

/** How each CV writes its labels and headings. */
const CV = {
  es: {
    source: cvEsSource,
    labels: { role: 'Rol', location: 'Ubicación', availability: 'Disponibilidad', email: 'Correo', period: 'Periodo', duration: 'Duración' },
    sections: {
      summary: 'Resumen profesional',
      skills: 'Habilidades técnicas',
      projects: 'Proyectos destacados',
      experience: 'Experiencia',
      education: 'Formación',
      languages: 'Idiomas',
    },
    status: { completed: 'Finalizado', 'in-progress': 'En curso', 'degree-pending': 'Título en trámite' },
    projectMarks: { 'in-progress': '*(en curso)*', 'in-production': '*(en producción)*' },
  },
  en: {
    source: cvEnSource,
    labels: { role: 'Role', location: 'Location', availability: 'Availability', email: 'Email', period: 'Period', duration: 'Duration' },
    sections: {
      summary: 'Professional summary',
      skills: 'Technical skills',
      projects: 'Featured projects',
      experience: 'Experience',
      education: 'Education',
      languages: 'Languages',
    },
    status: { completed: 'Completed', 'in-progress': 'In progress', 'degree-pending': 'Degree pending' },
    projectMarks: { 'in-progress': '*(in progress)*', 'in-production': '*(in production)*' },
  },
} as const;

const cvOf = (locale: Locale) => CV[locale].source.replace(/\r\n/g, '\n');

/** Section of a CV between a level-2 heading and the next one. */
const cvSection = (locale: Locale, heading: keyof (typeof CV)['es']['sections']) => {
  const cv = cvOf(locale);
  const start = cv.indexOf(`## ${CV[locale].sections[heading]}\n`);
  const end = cv.indexOf('\n## ', start + 1);
  return cv.slice(start, end === -1 ? undefined : end);
};

const byOrder = (a: { data: Frontmatter }, b: { data: Frontmatter }) => a.data.order - b.data.order;

const bodyLinesAppearIn = (body: string, source: string) => {
  const lines = body.split('\n').filter((line) => line.trim() !== '');
  expect(lines.length).toBeGreaterThan(0);
  for (const line of lines) expect(source).toContain(line);
};

describe('content entries', () => {
  describe.each(Object.entries(collections))('%s', (_name, { schema, count, es, en }) => {
    it(`has ${count} entries in each language`, () => {
      expect(es).toHaveLength(count);
      expect(en).toHaveLength(count);
    });

    it('has an English entry with the same file name for every Spanish entry', () => {
      expect(en.map(({ file }) => file).sort()).toEqual(es.map(({ file }) => file).sort());
    });

    it('validates every entry of both languages against its schema', () => {
      for (const entry of [...es, ...en]) {
        expect(schema.safeParse(entry.data).success, entry.path).toBe(true);
      }
    });
  });

  describe('fields that are never translated', () => {
    const pairs = <K extends keyof typeof collections>(name: K) =>
      collections[name].es.map((entry) => [entry, collections[name].en.find(({ file }) => file === entry.file)] as const);

    it('keeps name, email, GitHub, LinkedIn and featured stack in the profile', () => {
      for (const [es, en] of pairs('profile')) {
        for (const field of ['name', 'email', 'github', 'linkedin', 'featuredStack']) {
          expect(en?.data[field], field).toEqual(es.data[field]);
        }
      }
    });

    it('keeps order and presentation of every skill category', () => {
      for (const [es, en] of pairs('skills')) {
        expect(en?.data.order, es.file).toBe(es.data.order);
        expect(en?.data.presentation, es.file).toBe(es.data.presentation);
        expect(en?.data.items, es.file).toHaveLength(es.data.items.length);
      }
    });

    it('keeps name, order, status, featured block and stack of every project', () => {
      for (const [es, en] of pairs('projects')) {
        for (const field of ['name', 'order', 'status', 'featured', 'stack']) {
          expect(en?.data[field], `${es.file} ${field}`).toEqual(es.data[field]);
        }
      }
    });

    it('keeps the company and the order of every experience, and whether it shows a duration', () => {
      for (const [es, en] of pairs('experience')) {
        expect(en?.data.company).toBe(es.data.company);
        expect(en?.data.order, es.file).toBe(es.data.order);
        expect('duration' in (en?.data ?? {}), es.file).toBe('duration' in es.data);
      }
    });

    it('keeps institution, abbreviation, status, order and years of every education entry, and whether it has a specialization', () => {
      for (const [es, en] of pairs('education')) {
        expect('specialization' in (en?.data ?? {}), es.file).toBe('specialization' in es.data);
        for (const field of ['institution', 'institutionShort', 'status', 'order', 'startYear', 'endYear']) {
          expect(en?.data[field], `${es.file} ${field}`).toEqual(es.data[field]);
        }
      }
    });
  });

  describe.each(['es', 'en'] as const)('entries in %s match their CV', (locale) => {
    const cv = cvOf(locale);
    const { labels, status: statusText, projectMarks } = CV[locale];
    const profile = collections.profile[locale][0]?.data ?? {};

    it('matches the header and summary', () => {
      expect(cv).toContain(`# ${profile.name}\n`);
      expect(cv).toContain(`**${labels.role}:** ${profile.role}\n`);
      expect(cv).toContain(`**${labels.location}:** ${profile.location}\n`);
      expect(cv).toContain(`**${labels.email}:** ${profile.email}\n`);
      expect(cv).toContain(`**GitHub:** ${profile.github}\n`);
      expect(cv).toContain(`**LinkedIn:** ${profile.linkedin}\n`);
      expect(cvSection(locale, 'summary')).toContain(`\n${profile.summary}\n`);
    });

    // docs/specs/019-hero.md, CA-1: the hero intro and the availability come from the CV.
    it('matches the availability and the intro', () => {
      expect(profile.availability).toBeTruthy();
      expect(profile.intro).toBeTruthy();
      expect(cv).toContain(`**${labels.availability}:** ${profile.availability}\n`);
      expect(cvSection(locale, 'summary')).toContain(`\n${profile.intro}\n`);
    });

    it('matches every language with its level and tag', () => {
      const lines = cvSection(locale, 'languages')
        .split('\n')
        .filter((line) => line.startsWith('- **'));

      expect(profile.languages).toHaveLength(lines.length);
      (profile.languages ?? []).forEach(({ language, level, tag }: Frontmatter, index: number) => {
        const line = lines[index] ?? '';
        const levelPart = `- **${language}:** ${level}`;
        expect(line.startsWith(levelPart), line).toBe(true);
        expect(line.slice(levelPart.length).toLowerCase()).toBe(tag ? ` (${tag.toLowerCase()})` : '');
      });
    });

    it('takes every key point of practical experience and focus from the summary', () => {
      const summary = cvSection(locale, 'summary').toLowerCase();
      for (const point of [...(profile.practicalExperience ?? []), ...(profile.focusAreas ?? [])]) {
        expect(summary, point).toContain(point.toLowerCase());
      }
    });

    it('features stack that appears in the CV', () => {
      for (const technology of profile.featuredStack ?? []) {
        expect(cv, technology).toContain(technology);
      }
    });

    it('matches every skill category and its items, in order', () => {
      const section = cvSection(locale, 'skills');
      const skills = [...collections.skills[locale]].sort(byOrder);

      for (const { data } of skills) {
        expect(section).toContain(`### ${data.category}\n${data.items.join(', ')}\n`);
      }
      const positions = skills.map(({ data }) => section.indexOf(`### ${data.category}\n`));
      expect(positions).toEqual([...positions].sort((a, b) => a - b));
    });

    it('matches every project name, stack and achievement, in order', () => {
      const section = cvSection(locale, 'projects');
      const projects = [...collections.projects[locale]].sort(byOrder);

      for (const { data, body } of projects) {
        expect(section).toContain(`### ${data.name}`);
        expect(section).toContain(`**Stack:** ${data.stack.join(', ')}\n`);
        bodyLinesAppearIn(body, section);
      }
      const positions = projects.map(({ data }) => section.indexOf(`### ${data.name}`));
      expect(positions).toEqual([...positions].sort((a, b) => a - b));
    });

    it('gives every project the status marked in the CV, completed if it has no mark', () => {
      const section = cvSection(locale, 'projects');
      for (const { data } of collections.projects[locale]) {
        const marked = Object.entries(projectMarks).find(([, mark]) => section.includes(`### ${data.name} ${mark}\n`));
        expect(data.status, data.name).toBe(marked?.[0] ?? 'completed');
        if (!marked) expect(section).toContain(`### ${data.name}\n`);
      }
    });

    it('matches company, position, period, duration and achievements of every experience, in order', () => {
      const section = cvSection(locale, 'experience');
      const experiences = [...collections.experience[locale]].sort(byOrder);

      for (const { data, body } of experiences) {
        const duration = data.duration ? `**${labels.duration}:** ${data.duration}\n` : '';
        expect(section).toContain(
          `### ${data.company} — ${data.position}\n**${labels.period}:** ${data.period}\n${duration}\n${body}\n`,
        );
      }
      const positions = experiences.map(({ data }) => section.indexOf(`### ${data.company} — `));
      expect(positions).toEqual([...positions].sort((a, b) => a - b));
    });

    it('matches degree, specialization, institution, abbreviation, years and status of the education', () => {
      const section = cvSection(locale, 'education');
      for (const { data } of collections.education[locale]) {
        const status = statusText[data.status as keyof typeof statusText];
        expect(section).toContain(
          `- **${data.degree}**${data.specialization ? ` (${data.specialization})` : ''}\n  ${data.institution} (${data.institutionShort}) — *${data.startYear} – ${data.endYear} · ${status}*\n`,
        );
      }
    });
  });

  describe('Spanish content fixed by the specs', () => {
    const profile = collections.profile.es[0]?.data ?? {};
    const skills = [...collections.skills.es].sort(byOrder);
    const projects = [...collections.projects.es].sort(byOrder);
    const byDegree = (degree: string) => collections.education.es.find(({ data }) => data.degree === degree)?.data;

    it('lists the languages with their level and tag', () => {
      expect(profile.languages).toEqual([
        { language: 'Español', level: 'Dominio completo', tag: 'Lengua materna' },
        { language: 'Inglés', level: 'Competencia profesional', tag: 'B2' },
      ]);
    });

    it('features exactly the stack highlighted in cv.md, in order', () => {
      expect(profile.featuredStack).toEqual(['TypeScript', 'Node.js', 'Laravel 12', 'Spring Boot']);
    });

    it('has the professional summary of the current job and degree (docs/specs/016-cv-update.md, CA-3)', () => {
      expect(profile.summary).toBe(
        'Ingeniero de Software en Digie e Ingeniero en Desarrollo y Gestión de Software (título en trámite), con experiencia práctica en el diseño de APIs REST modulares, arquitecturas en tiempo real orientadas a eventos y sistemas de bases de datos relacionales. Dominio de TypeScript, Node.js, PHP (Laravel 12) y Java / Spring Boot, con un fuerte enfoque en Clean Architecture, microservicios, desarrollo asistido por IA guiado por specs y trabajo en equipo ágil.',
      );
    });

    it('lists exactly the key points of the summary, in order', () => {
      expect(profile.practicalExperience).toEqual([
        'Diseño de APIs REST modulares',
        'Arquitecturas en tiempo real orientadas a eventos',
        'Sistemas de bases de datos relacionales',
      ]);
      expect(profile.focusAreas).toEqual([
        'Clean Architecture',
        'Microservicios',
        'Desarrollo asistido por IA guiado por specs',
        'Trabajo en equipo ágil',
      ]);
    });

    it('adds "Desarrollo móvil" right after "Backend y web"', () => {
      const section = cvSection('es', 'skills');
      expect(section).toMatch(/### Backend y web\n[^\n]+\n\n### Desarrollo móvil\nAndroid nativo \(Java, Kotlin\), Ionic\n/);
      expect(skills[2]?.data).toMatchObject({
        category: 'Desarrollo móvil',
        order: 3,
        items: ['Android nativo (Java, Kotlin)', 'Ionic'],
      });
    });

    it('presents each category as the spec defines', () => {
      expect(skills.map(({ data }) => [data.category, data.presentation])).toEqual([
        ['Lenguajes y fundamentos', 'icons'],
        ['Backend y web', 'icons'],
        ['Desarrollo móvil', 'icons'],
        ['Bases de datos y caché', 'icons'],
        ['Cloud y DevOps', 'icons'],
        ['Seguridad y pruebas', 'icons'],
        ['Desarrollo asistido por IA', 'text'],
        ['Arquitectura y prácticas', 'tags'],
        ['CI/CD', 'text'],
        ['Contenedores / entornos', 'text'],
      ]);
    });

    it('lists the four projects with their status, and only DentissaApp as featured (016, CA-5)', () => {
      expect(projects.map(({ data }) => [data.name, data.status, data.featured])).toEqual([
        ['DentissaApp — Dental Practice Management Platform', 'completed', true],
        ['Refacciones Tortilleras — AI Function-Calling Parts Catalog', 'in-production', false],
        ['AI-Driven Development Plugins for Claude Code (ai-dd, odd)', 'in-production', false],
        ['Hardware Store Inventory Management API', 'completed', false],
      ]);
    });

    it('lists Digie before Syspyra Solutions, with two achievements each (016, CA-6)', () => {
      const experiences = [...collections.experience.es].sort(byOrder);

      expect(experiences.map(({ data, body }) => [data.company, data.duration, body.split('\n').length])).toEqual([
        ['Digie', undefined, 2],
        ['Syspyra Solutions', '4 meses', 2],
      ]);
    });

    it('orders, dates and marks the Engineering and the TSU as in the spec', () => {
      expect(byDegree('Ingeniería en Desarrollo y Gestión de Software')).toMatchObject({
        order: 1,
        startYear: 2025,
        endYear: 2026,
        status: 'degree-pending',
        institutionShort: 'UTCGG',
      });
      expect(byDegree('Ingeniería en Desarrollo y Gestión de Software')).not.toHaveProperty('specialization');
      expect(byDegree('TSU en Tecnologías de la Información')).toMatchObject({
        specialization: 'Desarrollo de Software Multiplataforma',
        order: 2,
        startYear: 2023,
        endYear: 2025,
        status: 'completed',
        institutionShort: 'UTCGG',
      });
    });
  });
});
