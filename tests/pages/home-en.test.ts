import { beforeAll, describe, expect, it } from 'vitest';
import packageJson from '../../package.json';
import vercelJson from '../../vercel.json';
import enProfileSource from '../../src/content/profile/en/profile.md?raw';
import esProfileSource from '../../src/content/profile/profile.md?raw';
import { SECTION_KEYS, UI } from '../../src/lib/i18n';

/*
 * The English home in `/en/` (specs/015-i18n, CA-1.1, CA-1.2, CA-1.3, CA-6.2), checked on the
 * generated HTML: the site is built with the Astro CLI into a temporary folder, because Vitest
 * cannot run the content collections of a page.
 */

const OUT_DIR = 'node_modules/.cache/home-en-dist';

type NodeModules = {
  execFileSync(file: string, args: string[], options: object): unknown;
  readFileSync(path: string, encoding: 'utf8'): string;
  rmSync(path: string, options: object): void;
  execPath: string;
};

const decode = (text: string) =>
  text.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const textOf = (html: string) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const attribute = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
/** First value of a quoted frontmatter field. */
const field = (source: string, name: string) => source.match(new RegExp(`^${name}:\\s*"([^"]*)"`, 'm'))?.[1] ?? '';
/** Landmarks and sections of the body, in document order. */
const outline = (html: string) =>
  [...html.matchAll(/<(header|main|footer|section|nav)\b([^>]*)>/g)].map(([, tag, attrs = '']) => `${tag}#${attribute(attrs, 'id') ?? ''}`);
const sectionIdsOf = (html: string) => outline(html).filter((item) => item.startsWith('section#') && item !== 'section#').map((item) => item.slice(8));

const en = UI.en;
let es = '';
let html = '';

beforeAll(async () => {
  const childProcess = (await import('node:child_process' as string)) as NodeModules;
  const fs = (await import('node:fs' as string)) as NodeModules;
  const { execPath } = (await import('node:process' as string)) as NodeModules;
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  childProcess.execFileSync(execPath, ['node_modules/astro/bin/astro.mjs', 'build', '--outDir', OUT_DIR], { stdio: 'pipe' });
  es = fs.readFileSync(`${OUT_DIR}/index.html`, 'utf8');
  html = fs.readFileSync(`${OUT_DIR}/en/index.html`, 'utf8');
}, 120_000);

describe('English home (dist/en/index.html)', () => {
  it('declares English as the document language', () => {
    expect(html).toMatch(/<html[^>]*\slang="en"/);
    expect(es).toMatch(/<html[^>]*\slang="es"/);
  });

  it('has the hero, the six sections, the navigation and the footer in the same order as the Spanish home', () => {
    const shape = (page: string) => outline(page).map((item) => (item.startsWith('section#') ? 'section' : item));
    expect(shape(html)).toEqual(shape(es));
    expect(textOf(html.match(/<h1[^>]*\sid="hero-name"[^>]*>[\s\S]*?<\/h1>/)?.[0] ?? '')).toBe('Luis Mario Gutiérrez Valdovinos');
    expect(html.match(/<footer\b/g)).toHaveLength(1);
  });

  it('anchors and titles the sections in English', () => {
    const headings = [...html.matchAll(/<h2[^>]*\sid="([^"]+)-title"[^>]*>([\s\S]*?)<\/h2>/g)].map(([, id, title]) => [id, textOf(title ?? '')]);

    expect(sectionIdsOf(html)).toEqual(SECTION_KEYS.map((key) => en.sections[key].anchor));
    expect(headings).toEqual([
      ['about', 'About me'],
      ['tech-stack', 'Tech stack'],
      ['projects', 'Projects'],
      ['experience', 'Professional experience'],
      ['education', 'Education'],
      ['languages', 'Languages'],
    ]);
  });

  it('names the navigation "Main", the menu button "Menu" and links the six English sections', () => {
    // The bar without its language selector (T07): brand, menu button and main navigation.
    const header = (html.match(/<header class="site-nav"[\s\S]*?<\/header>/)?.[0] ?? '').replace(/<nav class="site-lang"[\s\S]*?<\/nav>/, '');
    const nav = header.match(/<nav\b[^>]*>/)?.[0] ?? '';
    const links = [...header.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map(([, attrs = '', inner = '']) => ({
      href: attribute(attrs, 'href'),
      label: textOf(inner.replace(/<span[^>]*aria-hidden="true"[^>]*>[^<]*<\/span>/g, '')),
    }));

    expect(attribute(nav, 'aria-label')).toBe('Main');
    expect(textOf(header.match(/<button\b[\s\S]*?<\/button>/)?.[0] ?? '')).toBe('Menu');
    expect(links[0]?.href).toBe('#top');
    expect(links.slice(1).map(({ href, label }) => `${label.replace(/^\d+\s*/, '')} → ${href}`)).toEqual([
      'About → #about',
      'Tech stack → #tech-stack',
      'Projects → #projects',
      'Experience → #experience',
      'Education → #education',
      'Languages → #languages',
    ]);
  });

  it('shows the interface texts in English', () => {
    const text = textOf(html);

    for (const label of [en.about.practicalExperience, en.about.focus, en.status.completed, en.status['in-production'], en.status['degree-pending']]) {
      expect(text).toContain(label);
    }
    expect(html).toContain(`aria-label="${en.contact.label}"`);
    expect(html).toContain(`aria-label="${en.contact.email}: `);
    for (const label of [en.hero.emailMe, en.hero.viewProjects, en.hero.consoleLabel, field(enProfileSource, 'availability')]) {
      expect(text).toContain(label);
    }
  });

  it('shows none of the Spanish interface texts', () => {
    const text = textOf(html);
    const spanish = [UI.es.about.practicalExperience, UI.es.about.focus, ...Object.values(UI.es.status), UI.es.nav.menu];

    expect(spanish.filter((label) => text.includes(label))).toEqual([]);
    expect(html).not.toMatch(/aria-label="(Principal|Contacto|Correo)/);
    expect([UI.es.hero.emailMe, UI.es.hero.consoleLabel].filter((label) => text.includes(label))).toEqual([]);
  });

  it('takes the professional data from the English entries', () => {
    const text = textOf(html);

    expect(text).toContain(field(enProfileSource, 'role'));
    expect(text).toContain(field(enProfileSource, 'summary'));
    expect(text).toContain(field(enProfileSource, 'location'));
    expect(text).not.toContain(field(esProfileSource, 'summary'));
    expect(text).not.toContain(field(esProfileSource, 'location'));
  });
});

/*
 * Main flow of the site (docs/funcionamiento.md §3, docs/specs/016-cv-update.md CA-10): who the
 * author is, the six sections from the navigation, the contact and the other language.
 */
describe.each([
  { locale: 'es', page: () => es, source: esProfileSource, otherHome: '/en/', position: 'Ingeniero de Software', current: 'noviembre de 2026 – presente' },
  { locale: 'en', page: () => html, source: enProfileSource, otherHome: '/', position: 'Software Engineer', current: 'November 2026 – Present' },
] as const)('main flow of the $locale home', ({ locale, page, source, otherHome, position, current }) => {
  const ui = UI[locale];
  const blockById = (id: string) => page().match(new RegExp(`<section id="${id}"[\\s\\S]*?</section>`))?.[0] ?? '';
  const namesIn = (block: string) => [...block.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map(([, name]) => textOf(name ?? ''));

  it('says who the author is in the hero', () => {
    const main = textOf(page().match(/<main[\s\S]*?<\/main>/)?.[0] ?? '');

    expect(textOf(page().match(/<h1[\s\S]*?<\/h1>/)?.[0] ?? '')).toContain(field(source, 'name'));
    expect(main).toContain(field(source, 'role'));
    expect(main).toContain(field(source, 'location'));
  });

  // Main flow, step 1 (docs/specs/019-hero.md, CA-12): name, role, location and featured stack in the hero, without JavaScript.
  it('shows the role, the location and the featured stack in the hero', () => {
    const hero = page().match(/<section class="hero"[\s\S]*?<\/section>/)?.[0] ?? '';
    const block = source.match(/^featuredStack:\r?\n((?:[ \t]+- .*\r?\n)+)/m)?.[1] ?? '';
    const stack = [...block.matchAll(/- "([^"]+)"/g)].map(([, item]) => item!);
    const heroText = textOf(hero);

    expect(stack).toHaveLength(4);
    expect(heroText).toContain(field(source, 'role'));
    expect(heroText).toContain(field(source, 'location'));
    for (const item of stack) expect(heroText).toContain(`"${item}"`);
  });

  // Main flow, step 3: the email, GitHub and LinkedIn are in the hero too.
  it('offers the three contacts in the hero', () => {
    const hero = page().match(/<section class="hero"[\s\S]*?<\/section>/)?.[0] ?? '';

    expect(hero).toContain(`href="mailto:${field(source, 'email')}"`);
    expect(hero).toContain(`href="${field(source, 'github')}"`);
    expect(hero).toContain(`href="${field(source, 'linkedin')}"`);
  });

  it('describes the page with the summary', () => {
    const description = decode(page().match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
    expect(textOf(blockById(ui.sections.about.anchor))).toContain(field(source, 'summary'));
    expect(description).toBe(field(source, 'summary'));
  });

  it('reaches the six sections from the navigation', () => {
    const header = page().match(/<header class="site-nav"[\s\S]*?<\/header>/)?.[0] ?? '';

    for (const key of SECTION_KEYS) {
      const { anchor, title } = ui.sections[key];
      expect(header).toContain(`href="#${anchor}"`);
      expect(textOf(blockById(anchor).match(/<h2[\s\S]*?<\/h2>/)?.[0] ?? '')).toBe(title);
    }
  });

  it('shows the current job first, without duration', () => {
    const experience = blockById(ui.sections.experience.anchor);
    const period = experience.match(/<p[^>]*class="experience-period"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '';

    expect(namesIn(experience)).toEqual(['Digie', 'Syspyra Solutions']);
    expect(textOf(experience)).toContain(position);
    expect(textOf(period)).toBe(current);
  });

  it('shows the four projects with DentissaApp alone in the featured panel', () => {
    const projects = blockById(ui.sections.projects.anchor);

    expect(namesIn(projects)).toEqual([
      'DentissaApp — Dental Practice Management Platform',
      'Refacciones Tortilleras — AI Function-Calling Parts Catalog',
      'AI-Driven Development Plugins for Claude Code (ai-dd, odd)',
      'Hardware Store Inventory Management API',
    ]);
    expect(projects).toMatch(/projects-featured--single/);
    expect(projects).not.toMatch(/projects-connector/);
  });

  it('shows the 45 technologies with one inline icon each, and the new statuses', () => {
    const items = [...blockById(ui.sections.techStack.anchor).matchAll(/<li[^>]*class="tech-item"[^>]*>([\s\S]*?)<\/li>/g)];

    expect(items).toHaveLength(45);
    for (const [, item = ''] of items) expect(item.match(/<svg\b/g)).toHaveLength(1);
    expect(textOf(blockById(ui.sections.projects.anchor))).toContain(ui.status['in-production']);
    expect(textOf(blockById(ui.sections.education.anchor))).toContain(ui.status['degree-pending']);
  });

  it('offers the contact in the footer and the other language in the bar', () => {
    const footer = page().match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';
    const switcher = page().match(/<nav class="site-lang"[\s\S]*?<\/nav>/)?.[0] ?? '';

    expect(footer).toContain(`href="mailto:${field(source, 'email')}"`);
    expect(footer).toContain(`href="${field(source, 'github')}"`);
    expect(footer).toContain(`href="${field(source, 'linkedin')}"`);
    expect(switcher).toContain(`href="${otherHome}"`);
  });
});

describe('without new packages or routing rules (CA-6.2)', () => {
  it('adds no dependency', () => {
    expect(Object.keys(packageJson.dependencies)).toEqual(['astro']);
    expect(Object.keys(packageJson.devDependencies).sort()).toEqual(['@astrojs/check', 'typescript', 'vitest']);
  });

  it('keeps vercel.json without rewrites or language redirects', () => {
    // The only redirect is the old production host (docs/specs/017-official-url.md, CA-4).
    expect(Object.keys(vercelJson).sort()).toEqual(['headers', 'redirects']);
    expect(vercelJson.redirects.map((redirect) => redirect.has.map((condition) => condition.type))).toEqual([['host']]);
  });
});
