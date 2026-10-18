import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import BrandHeader from '../../src/components/BrandHeader.astro';
import NotFoundScreen from '../../src/components/NotFoundScreen.astro';
import SiteBrand from '../../src/components/SiteBrand.astro';
import siteBrandSource from '../../src/components/SiteBrand.astro?raw';
import { getNotFoundMeta } from '../../src/lib/page-meta';
import notFoundSource from '../../src/pages/404.astro?raw';

const textOf = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const attribute = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
/** Text a screen reader announces: everything except `aria-hidden` leaf elements. */
const accessibleTextOf = (html: string) => textOf(html.replace(/<(\w+)[^>]*aria-hidden="true"[^>]*>[^<]*<\/\1>/g, ''));

describe('SiteBrand', () => {
  it('shows the initials and keeps the full name as its accessible name', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(SiteBrand, { props: { name: 'Ana Beatriz Cruz', href: '/' } });
    const link = html.match(/<a\b[^>]*>/)?.[0] ?? '';

    expect(attribute(link, 'href')).toBe('/');
    expect(html).toMatch(/aria-hidden="true"[^>]*>ABC</);
    expect(accessibleTextOf(html)).toBe('Ana Beatriz Cruz');
  });
});

describe('BrandHeader', () => {
  let html = '';

  beforeAll(async () => {
    const container = await AstroContainer.create();
    html = await container.renderToString(BrandHeader, { props: { name: 'Ana Beatriz Cruz' } });
  });

  it('is a header with the brand alone, linking to the home', () => {
    const links = html.match(/<a\b[^>]*>/g) ?? [];

    expect(html.match(/<header\b/g)).toHaveLength(1);
    expect(links).toHaveLength(1);
    expect(attribute(links[0] ?? '', 'href')).toBe('/');
  });

  it('has no section links and no menu button', () => {
    expect(html).not.toMatch(/<nav\b|<button\b|<ul\b/);
  });
});

describe('NotFoundScreen', () => {
  let html = '';

  beforeAll(async () => {
    const container = await AstroContainer.create();
    html = await container.renderToString(NotFoundScreen);
  });

  it('shows the code, the heading, the line and the link, in that order', () => {
    const code = html.match(/404/)?.index ?? -1;
    const heading = html.match(/<h1\b/)?.index ?? -1;
    const line = html.indexOf('La ruta que buscas no existe o se ha movido.');
    const link = html.match(/<a\b/)?.index ?? -1;

    expect(code).toBeGreaterThan(-1);
    expect(heading).toBeGreaterThan(code);
    expect(line).toBeGreaterThan(heading);
    expect(link).toBeGreaterThan(line);
  });

  it('has a single h1 "Página no encontrada"', () => {
    const headings = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)];
    expect(headings).toHaveLength(1);
    expect(textOf(headings[0]?.[1] ?? '')).toBe('Página no encontrada');
  });

  it('announces the code as "404", whatever the decoded text shows', () => {
    const code = html.match(/<p[^>]*class="[^"]*not-found-code[^"]*"[^>]*>/)?.[0] ?? '';

    expect(attribute(code, 'aria-label')).toBe('404');
    expect(html).toMatch(/aria-hidden="true"[^>]*>404</);
  });

  it('links back to each home with a decorative arrow: "Volver al inicio" and "Back to home"', () => {
    const links = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)];

    expect(links.map(([, attrs = '', inner = '']) => [attribute(attrs, 'href'), textOf(inner)])).toEqual([
      ['/', 'Volver al inicio'],
      ['/en/', 'Back to home'],
    ]);
    for (const [, , inner = ''] of links) expect(inner).toMatch(/<svg\b[^>]*aria-hidden="true"/);
  });

  describe('English block (specs/015-i18n, CA-5.1)', () => {
    const block = () => html.match(/<div\b[^>]*\slang="en"[^>]*>([\s\S]*?)<\/a>/)?.[1] ?? '';

    it('follows "Volver al inicio" inside an element with lang="en"', () => {
      expect(html.match(/\slang="en"/g)).toHaveLength(1);
      expect(html.indexOf('lang="en"')).toBeGreaterThan(html.indexOf('Volver al inicio'));
    });

    it('opens with a decorative "EN" separator hidden from assistive technology', () => {
      const separator = block().match(/^\s*<div\b[^>]*>[\s\S]*?<\/div>/)?.[0] ?? '';
      expect(separator).toMatch(/^\s*<div\b[^>]*aria-hidden="true"/);
      expect(textOf(separator)).toBe('EN');
    });

    it('shows "Page not found" as a paragraph, its line and "Back to home", in that order', () => {
      const visible = block().replace(/<div\b[^>]*aria-hidden="true"[\s\S]*?<\/div>/, '').replace(/<\/(p|svg)>/g, '$& ');
      const text = accessibleTextOf(visible);
      expect(text.replace(/&#39;/g, "'")).toBe("Page not found The page you're looking for doesn't exist or has been moved. Back to home");
      expect(block()).toMatch(/<p\b[^>]*>Page not found<\/p>/);
      expect(block()).not.toMatch(/<h[1-6]\b/);
    });
  });

  it('has all its content in the HTML, without JavaScript', () => {
    const withoutScripts = html.replace(/<script[\s\S]*?<\/script>/g, '');

    expect(withoutScripts).toContain('404');
    expect(withoutScripts).toContain('Página no encontrada');
    expect(withoutScripts).toContain('La ruta que buscas no existe o se ha movido.');
    expect(withoutScripts).toMatch(/<a\s[^>]*href="\/"/);
  });
});

describe('404 page', () => {
  it('renders the brand header, the screen and the footer, in that order', () => {
    const order = ['<BrandHeader', '<main', '<NotFoundScreen', '</main>', '<SiteFooter'].map((tag) => notFoundSource.indexOf(tag));
    expect(order.every((index) => index > -1)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it('is titled in both languages (specs/015-i18n, CA-5.2)', () => {
    expect(getNotFoundMeta({ name: 'Ana Cruz' }).title).toBe('Página no encontrada · Page not found — Ana Cruz');
  });

  it('has no language selector', () => {
    expect(notFoundSource).not.toMatch(/SiteNav|hreflang|site-lang/);
  });

  it('is not indexed and carries no sharing metadata', () => {
    const layout = notFoundSource.match(/<BaseLayout\b[\s\S]*?>/)?.[0] ?? '';
    expect(layout).toMatch(/\bnoindex\b/);
    expect(layout).not.toMatch(/\bseo=/);
    expect(notFoundSource).toMatch(/getNotFoundMeta\(profile\.data\)/);
  });
});

describe('SiteBrand styles', () => {
  const styles = siteBrandSource.match(/<style[^>]*>([\s\S]*?)<\/style>/)?.[1] ?? '';

  it('hides the full name only visually', () => {
    const name = styles.match(/\.site-brand-name\s*\{([^}]*)\}/)?.[1] ?? '';

    expect(name).toMatch(/position:\s*absolute/);
    expect(name).toMatch(/overflow:\s*hidden/);
    expect(name).not.toMatch(/display:\s*none|visibility:\s*hidden/);
  });

  it('uses only design tokens', () => {
    const values = [...styles.matchAll(/:\s*([^;{}]+);/g)].map(([, value]) => value ?? '');
    expect(values.filter((value) => /#[0-9a-f]{3,8}\b|\b(rgba?|hsla?)\(|\b\d*\.?\d+(px|rem|em|%|ms|s)\b/i.test(value))).toEqual([]);
  });

  it('shows the focus ring of the system', () => {
    expect(styles).toMatch(/\.site-brand:focus-visible\s*\{[^}]*outline:\s*var\(--focus-ring\)/);
  });
});
