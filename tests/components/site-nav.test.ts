import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import SiteNav from '../../src/components/SiteNav.astro';
import { SECTION_ANCHORS, type SectionKey } from '../../src/lib/i18n';
import { NAV_LINKS } from '../../src/lib/navigation';
import indexSource from '../../src/components/HomePage.astro?raw';

const componentSources = import.meta.glob('/src/components/*.astro', { query: '?raw', import: 'default', eager: true }) as Record<
  string,
  string
>;

const textOf = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const attribute = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
/** Text a screen reader announces: everything except `aria-hidden` subtrees (leaf spans only). */
const accessibleTextOf = (html: string) => textOf(html.replace(/<span[^>]*aria-hidden="true"[^>]*>[^<]*<\/span>/g, ''));
const linksOf = (html: string) => [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)].map(([, attrs = '', inner = '']) => ({ attrs, inner }));

describe('SiteNav', () => {
  let html = '';

  beforeAll(async () => {
    const container = await AstroContainer.create();
    html = await container.renderToString(SiteNav, { props: { name: 'Ana Beatriz Cruz Díaz' } });
  });

  it('is a single header with the "Principal" navigation and then the "Idioma" selector', () => {
    expect(html.match(/<header\b/g)).toHaveLength(1);
    expect(html.match(/<nav\b[^>]*>/g)).toEqual([
      expect.stringMatching(/aria-label="Principal"/),
      expect.stringMatching(/aria-label="Idioma"/),
    ]);
  });

  it('lists the six section links in order, numbered, with their anchors', () => {
    const nav = html.match(/<nav\b[^>]*aria-label="Principal"[\s\S]*?<\/nav>/)?.[0] ?? '';
    const links = linksOf(nav);

    expect(links.map(({ attrs }) => attribute(attrs, 'href'))).toEqual(NAV_LINKS.map(({ anchor }) => `#${anchor}`));
    expect(links.map(({ inner }) => textOf(inner))).toEqual(
      NAV_LINKS.map(({ label }, index) => `${String(index + 1).padStart(2, '0')} ${label}`),
    );
    expect(nav).toMatch(/<ul\b[\s\S]*<li\b/);
  });

  it('puts the focusable elements in order: brand, menu button, six links, language link', () => {
    const focusable = [...html.matchAll(/<(a|button)\b([^>]*)>/g)].map(([, tag, attrs = '']) =>
      tag === 'button' ? 'button' : attribute(attrs, 'href'),
    );

    expect(focusable).toEqual(['#top', 'button', ...NAV_LINKS.map(({ anchor }) => `#${anchor}`), '/en/']);
  });

  it('has no skip link (removed from the spec: landmarks and headings already bypass the bar)', () => {
    expect(html).not.toContain('#contenido');
    expect(html).not.toContain('Saltar al contenido');
  });

  it('shows the initials of the name in the brand and names it with the full name', () => {
    const brand = linksOf(html).find(({ attrs }) => attribute(attrs, 'href') === '#top')?.inner ?? '';

    expect(brand).toMatch(/<span[^>]*aria-hidden="true"[^>]*>ABCD<\/span>/);
    expect(accessibleTextOf(brand)).toBe('Ana Beatriz Cruz Díaz');
  });

  it('renders the menu button hidden and collapsed, controlling the link list', () => {
    const button = html.match(/<button\b[^>]*>/)?.[0] ?? '';
    const list = html.match(/<ul\b[^>]*>/)?.[0] ?? '';

    expect(button).toMatch(/\shidden(?=[\s=>])/);
    expect(attribute(button, 'type')).toBe('button');
    expect(attribute(button, 'aria-expanded')).toBe('false');
    expect(attribute(button, 'aria-controls')).toBe(attribute(list, 'id'));
    expect(attribute(list, 'id')).toBeTruthy();
    expect(textOf(html.match(/<button\b[\s\S]*?<\/button>/)?.[0] ?? '')).toBe('Menú');
  });

  it('marks no section link as current without JavaScript', () => {
    const nav = html.match(/<nav\b[^>]*aria-label="Principal"[\s\S]*?<\/nav>/)?.[0] ?? '';
    expect(nav).not.toContain('aria-current');
  });
});

describe('language selector (specs/015-i18n, CA-3.1)', () => {
  const render = async (locale: 'es' | 'en') => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(SiteNav, { props: { name: 'Ana Cruz', locale } });
    const selector = html.match(/<nav\b[^>]*aria-label="(Idioma|Language)"[\s\S]*?<\/nav>/)?.[0] ?? '';
    return { html, selector };
  };

  it.each([
    ['es', 'Idioma', 'ES', { href: '/en/', hreflang: 'en', lang: 'en', label: 'English', text: 'EN' }],
    ['en', 'Language', 'EN', { href: '/', hreflang: 'es', lang: 'es', label: 'Español', text: 'ES' }],
  ] as const)('in %s: named "%s", shows the current %s and links the other home', async (locale, label, current, other) => {
    const { html, selector } = await render(locale);
    const links = linksOf(selector);
    // The current language: its tag and its content (the marker span and the code).
    const currentTag = selector.match(/<(\w+)\b[^>]*aria-current="true"[^>]*>((?:<span\b[^>]*><\/span>)?[^<]*)<\/\1>/);

    expect(html).toMatch(new RegExp(`<nav\\b[^>]*aria-label="${label}"`));
    expect(links).toHaveLength(1);
    expect(attribute(links[0]?.attrs ?? '', 'href')).toBe(other.href);
    expect(attribute(links[0]?.attrs ?? '', 'hreflang')).toBe(other.hreflang);
    expect(attribute(links[0]?.attrs ?? '', 'lang')).toBe(other.lang);
    expect(attribute(links[0]?.attrs ?? '', 'aria-label')).toBe(other.label);
    expect(textOf(links[0]?.inner ?? '')).toBe(other.text);
    expect(currentTag?.[1]).not.toBe('a');
    expect(accessibleTextOf(currentTag?.[2] ?? '')).toBe(current);
    expect(currentTag?.[2]).toMatch(/site-nav-marker[^>]*aria-hidden="true"|aria-hidden="true"[^>]*site-nav-marker/);
  });

  it.each(['es', 'en'] as const)('in %s: reads "ES / EN", with the bar hidden from assistive technology', async (locale) => {
    const { selector } = await render(locale);

    expect(textOf(selector)).toBe('ES/EN');
    expect(selector).toMatch(/<span\b[^>]*aria-hidden="true"[^>]*>\/<\/span>/);
  });

  it('is the last element of the bar, after the main navigation and outside the menu panel', async () => {
    const { html } = await render('es');
    const order = [...html.matchAll(/<a\b[^>]*class="site-brand"[^>]*>|<button\b[^>]*>|<nav\b[^>]*>/g)].map(([tag]) =>
      tag.startsWith('<a') ? 'brand' : tag.startsWith('<button') ? 'button' : (attribute(tag, 'aria-label') ?? ''),
    );
    const list = html.match(/<ul\b[^>]*id="site-nav-list"[\s\S]*?<\/ul>/)?.[0] ?? '';

    expect(order).toEqual(['brand', 'button', 'Principal', 'Idioma']);
    expect(list).not.toMatch(/hreflang/);
  });
});

describe('home page', () => {
  const main = indexSource.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';

  it('renders SiteNav with the profile name before main, and main with its content id', () => {
    expect(indexSource).toMatch(/<SiteNav\s+name=\{\s*name\s*\}\s+locale=\{\s*locale\s*\}\s*\/>\s*<main\b/);
    expect(indexSource).toMatch(/<main\s+id="contenido"\s*>/);
  });

  it('links every section of main, in the order they appear', () => {
    const components = [...main.matchAll(/<([A-Z]\w*)[\s/>]/g)].map(([, name]) => name);
    const sectionIds = components.flatMap((name) => {
      const source = componentSources[`/src/components/${name}.astro`] ?? '';
      // Each section takes its anchor from the dictionary entry it reads (`UI[locale].sections.<key>`).
      const key = source.match(/UI\[locale\]\.sections\.(\w+)/)?.[1] as SectionKey | undefined;
      return key && /<section\s[^>]*\bid=\{anchor\}/.test(source) ? [SECTION_ANCHORS.es[key]] : [];
    });

    expect(sectionIds).toEqual(NAV_LINKS.map(({ anchor }) => anchor));
  });
});
