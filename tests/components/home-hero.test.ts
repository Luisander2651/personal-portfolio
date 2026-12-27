import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import HomeHero from '../../src/components/HomeHero.astro';
import heroSource from '../../src/components/HomeHero.astro?raw';
import type { ConsoleData } from '../../src/lib/api-console';
import { UI } from '../../src/lib/i18n';

/* The hero of version 2 (docs/specs/019-hero.md): CA-2, CA-4 and CA-11, without JavaScript. */

const consoleData: ConsoleData = {
  profile: {
    name: 'Persona de Prueba',
    role: 'Rol de Prueba',
    location: 'Ciudad de Prueba',
    stack: ['Tech A', 'Tech B', 'Tech C', 'Tech D'],
    email: 'prueba@example.com',
    github: 'https://github.com/prueba',
    linkedin: 'https://www.linkedin.com/in/prueba',
  },
  skills: [{ category: 'Lenguajes', count: 3 }],
  projects: [{ name: 'Proyecto', status: 'Finalizado' }],
  experience: [{ company: 'Empresa', period: '2025' }],
};

const heroProps = {
  name: consoleData.profile.name,
  role: consoleData.profile.role,
  location: consoleData.profile.location,
  availability: 'Disponible para nuevos proyectos',
  intro: 'Una intro de prueba.',
  github: consoleData.profile.github,
  linkedin: consoleData.profile.linkedin,
  email: consoleData.profile.email,
  consoleData,
};

const decode = (text: string) =>
  text.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const textOf = (html: string) => decode(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
const attribute = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const es = UI.es.hero;

describe('HomeHero', () => {
  let html = '';

  beforeAll(async () => {
    const container = await AstroContainer.create();
    html = await container.renderToString(HomeHero, { props: heroProps });
  });

  describe('text column (CA-2)', () => {
    it('shows the badge, the name, the intro, the actions and the location, in that order', () => {
      const order = [
        html.indexOf(heroProps.availability),
        html.indexOf('<h1'),
        html.indexOf(heroProps.intro),
        html.indexOf(es.emailMe),
        html.indexOf(heroProps.location),
      ];
      expect(order.every((index) => index > 0)).toBe(true);
      expect([...order].sort((a, b) => a - b)).toEqual(order);
    });

    it('shows the availability as a live badge', () => {
      const start = html.search(/<span[^>]*class="[^"]*hero-availability/);
      const badge = start < 0 ? '' : html.slice(start, html.indexOf('<h1', start));
      expect(badge).toContain('data-live');
      expect(textOf(badge)).toBe(heroProps.availability);
    });

    it('renders a single h1 whose text is the full name, one masked word at a time', () => {
      const headings = [...html.matchAll(/<h1([^>]*)>([\s\S]*?)<\/h1>/g)];

      expect(headings).toHaveLength(1);
      expect(attribute(`<h1${headings[0]?.[1]}>`, 'id')).toBe('hero-name');
      expect(textOf(headings[0]?.[2] ?? '')).toBe(heroProps.name);
      expect(headings[0]?.[2].match(/class="hero-word"/g)).toHaveLength(heroProps.name.split(' ').length);
      expect(headings[0]?.[2]).not.toContain('aria-hidden');
    });

    it('links "Escríbeme" to the email and "Ver proyectos" to the projects', () => {
      const links = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map(([, attributes, content]) => ({
        href: attribute(`<a${attributes}>`, 'href'),
        label: attribute(`<a${attributes}>`, 'aria-label'),
        text: textOf(content ?? ''),
      }));

      expect(links).toEqual(
        expect.arrayContaining([
          { href: `mailto:${heroProps.email}`, label: undefined, text: es.emailMe },
          { href: '#proyectos', label: undefined, text: es.viewProjects },
          { href: heroProps.github, label: UI.es.contact.github, text: '' },
          { href: heroProps.linkedin, label: UI.es.contact.linkedin, text: '' },
        ]),
      );
    });

    it('shows the location, and the local time only once the script fills it', () => {
      const local = html.match(/<p[^>]*class="[^"]*hero-local[^"]*"[^>]*>([\s\S]*?)<\/p>/)?.[0] ?? '';
      expect(textOf(local)).toContain(heroProps.location);
      expect(local).toMatch(/<span[^>]*data-hero-clock[^>]*hidden/);
      expect(local).not.toContain('--:--');
    });
  });

  describe('photo (CA-3)', () => {
    it('is optimized, described and loaded first', () => {
      const image = html.match(/<img\b[^>]*>/)?.[0] ?? '';

      expect(attribute(image, 'src')).toMatch(/^\/(_image|@fs|_astro)/);
      expect(attribute(image, 'alt')).toBe(es.photoAlt);
      expect(attribute(image, 'width')).toBeTruthy();
      expect(attribute(image, 'height')).toBeTruthy();
      expect(attribute(image, 'fetchpriority')).toBe('high');
      expect(attribute(image, 'loading')).not.toBe('lazy');
    });
  });

  describe('console without JavaScript (CA-4)', () => {
    it('already shows the answer of GET /perfil, with the featured stack', () => {
      const output = html.match(/<pre[^>]*data-console-out[^>]*>([\s\S]*?)<\/pre>/)?.[1] ?? '';

      expect(JSON.parse(textOf(output.replace(/<\/span>\n/g, '</span>\n')))).toEqual({
        nombre: heroProps.name,
        rol: heroProps.role,
        ubicacion: heroProps.location,
        stack: consoleData.profile.stack,
        disponible: true,
      });
      expect(textOf(html.match(/<span[^>]*data-console-status[^>]*>[\s\S]*?<\/span>/)?.[0] ?? '')).toBe('200 OK');
      expect(attribute(html.match(/<input\b[^>]*>/)?.[0] ?? '', 'value')).toBe('/perfil');
    });

    it('keeps the tabs, the field and the send button disabled until the script runs', () => {
      const controls = [...html.matchAll(/<(button|input)\b[^>]*data-console-control[^>]*>/g)].map(([tag]) => tag);

      expect(controls).toHaveLength(7);
      expect(controls.every((tag) => /\sdisabled(\s|>|=)/.test(tag))).toBe(true);
    });

    it('offers the five routes as tabs, the first one pressed', () => {
      const tabs = [...html.matchAll(/<button\b([^>]*)data-endpoint="([^"]+)"([^>]*)>/g)].map(([tag, , path]) => ({
        path,
        pressed: attribute(tag, 'aria-pressed'),
      }));

      expect(tabs).toEqual([
        { path: '/perfil', pressed: 'true' },
        { path: '/stack', pressed: 'false' },
        { path: '/proyectos', pressed: 'false' },
        { path: '/experiencia', pressed: 'false' },
        { path: '/contacto', pressed: 'false' },
      ]);
    });

    it('labels the field, says the API is simulated and announces the answer politely', () => {
      const input = html.match(/<input\b[^>]*>/)?.[0] ?? '';
      const label = html.match(new RegExp(`<label[^>]*for="${attribute(input, 'id')}"[^>]*>([\\s\\S]*?)</label>`))?.[1] ?? '';

      expect(textOf(label)).toBe(es.route);
      expect(attribute(input, 'maxlength')).toBe('40');
      expect(html).toContain(es.consoleLabel);
      expect(html).toMatch(/<pre[^>]*aria-live="polite"/);
    });

    it('links to the section of the route', () => {
      const goto = html.match(/<a\b[^>]*data-console-goto[^>]*>/)?.[0] ?? '';
      expect(attribute(goto, 'href')).toBe('#sobre-mi');
    });
  });

  describe('version 1 hero (CA-11)', () => {
    it('is gone', () => {
      expect(heroSource).not.toContain('render(profile)');
      expect(heroSource).not.toContain('hero-code');
      expect(heroSource).not.toMatch(/compile/i);
      expect(html).not.toContain('hero-card');
    });
  });
});
