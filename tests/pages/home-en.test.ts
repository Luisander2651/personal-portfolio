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
    expect(html).toMatch(/<h1[^>]*\sid="hero-name"[^>]*>Luis Mario Gutiérrez Valdovinos<\/h1>/);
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
    expect(html).toContain(`aria-label="${en.contact.email}"`);
    expect(html).toContain(`aria-label="${en.contact.email}: `);
  });

  it('shows none of the Spanish interface texts', () => {
    const text = textOf(html);
    const spanish = [UI.es.about.practicalExperience, UI.es.about.focus, ...Object.values(UI.es.status), UI.es.nav.menu];

    expect(spanish.filter((label) => text.includes(label))).toEqual([]);
    expect(html).not.toMatch(/aria-label="(Principal|Contacto|Correo)/);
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

describe('without new packages or routing rules (CA-6.2)', () => {
  it('adds no dependency', () => {
    expect(Object.keys(packageJson.dependencies)).toEqual(['astro']);
    expect(Object.keys(packageJson.devDependencies).sort()).toEqual(['@astrojs/check', 'typescript', 'vitest']);
  });

  it('keeps vercel.json without redirects or rewrites', () => {
    expect(Object.keys(vercelJson)).toEqual(['headers']);
  });
});
