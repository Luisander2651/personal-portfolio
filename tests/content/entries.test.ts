import { describe, expect, it } from 'vitest';
import cvSource from '../../docs/cv.md?raw';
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

const cv = cvSource.replace(/\r\n/g, '\n');

const entriesOf = (modules: Record<string, unknown>) =>
  Object.entries(modules as Record<string, MarkdownEntry>).map(([path, module]) => ({
    path,
    data: module.frontmatter as Frontmatter,
    body: module.rawContent().replace(/\r\n/g, '\n').trim(),
  }));

const collections = {
  profile: {
    schema: profileSchema,
    count: 1,
    entries: entriesOf(import.meta.glob('/src/content/profile/*.md', { eager: true })),
  },
  skills: {
    schema: skillSchema,
    count: 10,
    entries: entriesOf(import.meta.glob('/src/content/skills/*.md', { eager: true })),
  },
  projects: {
    schema: projectSchema,
    count: 5,
    entries: entriesOf(import.meta.glob('/src/content/projects/*.md', { eager: true })),
  },
  experience: {
    schema: experienceSchema,
    count: 1,
    entries: entriesOf(import.meta.glob('/src/content/experience/*.md', { eager: true })),
  },
  education: {
    schema: educationSchema,
    count: 2,
    entries: entriesOf(import.meta.glob('/src/content/education/*.md', { eager: true })),
  },
};

/** Section of cv.md between a level-2 heading and the next one. */
const cvSection = (heading: string) => {
  const start = cv.indexOf(`## ${heading}\n`);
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
  describe.each(Object.entries(collections))('%s', (_name, { schema, count, entries }) => {
    it(`has ${count} entries`, () => {
      expect(entries).toHaveLength(count);
    });

    it('validates every entry against its schema', () => {
      for (const entry of entries) {
        expect(schema.safeParse(entry.data).success, entry.path).toBe(true);
      }
    });
  });

  describe('profile', () => {
    const profile = collections.profile.entries[0]?.data ?? {};

    it('matches the header and summary of cv.md', () => {
      expect(cv).toContain(`# ${profile.name}\n`);
      expect(cv).toContain(`**Rol:** ${profile.role}\n`);
      expect(cv).toContain(`**Ubicación:** ${profile.location}\n`);
      expect(cv).toContain(`**Correo:** ${profile.email}\n`);
      expect(cv).toContain(`**GitHub:** ${profile.github}\n`);
      expect(cv).toContain(`**LinkedIn:** ${profile.linkedin}\n`);
      expect(cvSection('Resumen profesional')).toContain(`\n${profile.summary}\n`);
    });

    it('lists the languages with their level and tag', () => {
      expect(profile.languages).toEqual([
        { language: 'Español', level: 'Dominio completo', tag: 'Lengua materna' },
        { language: 'Inglés', level: 'Competencia profesional', tag: 'B2' },
      ]);
    });

    it('matches every language of cv.md', () => {
      const lines = cvSection('Idiomas')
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

    it('features exactly the stack highlighted in cv.md, in order', () => {
      expect(profile.featuredStack).toEqual(['TypeScript', 'Node.js', 'Laravel 12', 'Spring Boot']);
      for (const technology of profile.featuredStack ?? []) {
        expect(cv, technology).toContain(technology);
      }
    });

    it('has the professional summary aligned with the official degree', () => {
      expect(profile.summary).toBe(
        'Estudiante de Ingeniería en Tecnologías de la Información, especializado en Desarrollo de Software Multiplataforma, con experiencia práctica en el diseño de APIs REST modulares, arquitecturas en tiempo real orientadas a eventos y sistemas de bases de datos relacionales. Dominio de TypeScript, Node.js, PHP (Laravel 12) y Java / Spring Boot, con un fuerte enfoque en Clean Architecture, microservicios, escalabilidad de sistemas y trabajo en equipo ágil.',
      );
    });

    describe.each([
      [
        'practicalExperience',
        [
          'Diseño de APIs REST modulares',
          'Arquitecturas en tiempo real orientadas a eventos',
          'Sistemas de bases de datos relacionales',
        ],
      ],
      ['focusAreas', ['Clean Architecture', 'Microservicios', 'Escalabilidad de sistemas', 'Trabajo en equipo ágil']],
    ])('%s', (field, expected) => {
      it('lists exactly the key points of the summary, in order', () => {
        expect(profile[field]).toEqual(expected);
      });

      it('takes every key point from the summary of cv.md', () => {
        const summary = cvSection('Resumen profesional').toLowerCase();
        for (const point of profile[field] ?? []) {
          expect(summary, point).toContain(point.toLowerCase());
        }
      });
    });
  });

  describe('skills', () => {
    const section = cvSection('Habilidades técnicas');
    const skills = [...collections.skills.entries].sort(byOrder);

    it('matches every category and its items in cv.md', () => {
      for (const { data } of skills) {
        expect(section).toContain(`### ${data.category}\n${data.items.join(', ')}\n`);
      }
    });

    it('follows the order of cv.md', () => {
      const positions = skills.map(({ data }) => section.indexOf(`### ${data.category}\n`));
      expect(positions).toEqual([...positions].sort((a, b) => a - b));
    });

    it('adds "Desarrollo móvil" right after "Backend y web"', () => {
      expect(section).toContain('### Backend y web\n');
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
        ['DevOps y herramientas', 'icons'],
        ['Seguridad y pruebas', 'icons'],
        ['Desarrollo asistido por IA', 'text'],
        ['Arquitectura y prácticas', 'tags'],
        ['CI/CD', 'text'],
        ['Contenedores / entornos', 'text'],
      ]);
    });
  });

  describe('projects', () => {
    const section = cvSection('Proyectos destacados');
    const projects = [...collections.projects.entries].sort(byOrder);

    it('matches every name, stack and achievement in cv.md', () => {
      for (const { data, body } of projects) {
        expect(section).toContain(`### ${data.name}`);
        expect(section).toContain(`**Stack:** ${data.stack.join(', ')}\n`);
        bodyLinesAppearIn(body, section);
      }
    });

    it('follows the order of cv.md', () => {
      const positions = projects.map(({ data }) => section.indexOf(`### ${data.name}`));
      expect(positions).toEqual([...positions].sort((a, b) => a - b));
    });

    it('marks only the two DentissaApp projects as featured', () => {
      const featured = projects.filter(({ data }) => data.featured).map(({ data }) => data.name);

      expect(featured).toEqual(['DentissaApp — Dental Practice Management Platform', 'DentissaApp — Auth Microservice']);
    });

    it('marks as in progress exactly the projects marked "(en curso)" in cv.md', () => {
      for (const { data } of projects) {
        const inProgress = section.includes(`### ${data.name} *(en curso)*\n`);
        expect(data.status, data.name).toBe(inProgress ? 'in-progress' : 'completed');
      }
      expect(projects.filter(({ data }) => data.status === 'in-progress').map(({ data }) => data.name)).toEqual([
        'DentissaApp — Auth Microservice',
      ]);
    });
  });

  describe('experience', () => {
    const section = cvSection('Experiencia');

    it('matches company, position, period, duration and achievements in cv.md', () => {
      for (const { data, body } of collections.experience.entries) {
        expect(section).toContain(`### ${data.company} — ${data.position}\n`);
        expect(section).toContain(`**Periodo:** ${data.period}\n**Duración:** ${data.duration}\n`);
        bodyLinesAppearIn(body, section);
      }
    });

    it('lists the three achievements of Syspyra Solutions in order', () => {
      const [entry] = collections.experience.entries;
      const achievements = (entry?.body ?? '').split('\n').filter((line) => line.startsWith('- '));

      expect(achievements).toEqual([
        '- Contribuí a la construcción de una sección de la página principal corporativa para presentar un producto que aún no estaba en el catálogo, y desarrollé una sección específica dedicada a ese producto.',
        '- Mantuve y optimicé plataformas web corporativas, desplegando funcionalidades a medida que mejoraron la estructura del sitio y la navegación de los usuarios.',
        '- Redacté documentación técnica y guías de uso de APIs para equipos internos, agilizando la incorporación de personal y el mantenimiento de las plataformas.',
      ]);
    });
  });

  describe('education', () => {
    const section = cvSection('Formación');
    const byDegree = (degree: string) =>
      collections.education.entries.find(({ data }) => data.degree === degree)?.data;

    it('matches degree, specialization, institution, abbreviation, years and status in cv.md', () => {
      const statusText = { completed: 'Finalizado', 'in-progress': 'En curso' } as const;

      for (const { data } of collections.education.entries) {
        const status = statusText[data.status as keyof typeof statusText];
        expect(section).toContain(
          `- **${data.degree}** (${data.specialization})\n  ${data.institution} (${data.institutionShort}) — *${data.startYear} – ${data.endYear} · ${status}*\n`,
        );
      }
    });

    it('orders, dates and marks the Engineering and the TSU as in the spec', () => {
      expect(byDegree('Ingeniería en Tecnologías de la Información')).toMatchObject({
        order: 1,
        startYear: 2025,
        endYear: 2026,
        status: 'in-progress',
        institutionShort: 'UTCGG',
      });
      expect(byDegree('TSU en Tecnologías de la Información')).toMatchObject({
        order: 2,
        startYear: 2023,
        endYear: 2025,
        status: 'completed',
        institutionShort: 'UTCGG',
      });
    });
  });
});
