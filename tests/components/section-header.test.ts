import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import SectionHeader from '../../src/components/SectionHeader.astro';
import sectionHeaderSource from '../../src/components/SectionHeader.astro?raw';

const props = { anchor: 'seccion-de-prueba', title: 'Sección de prueba', headingId: 'seccion-de-prueba-title' };

const textOf = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

describe('SectionHeader', () => {
  let html = '';

  beforeAll(async () => {
    const container = await AstroContainer.create();
    html = await container.renderToString(SectionHeader, { props });
  });

  it('renders a single h2 with the title and the given id', () => {
    const headings = [...html.matchAll(/<h2([^>]*)>([\s\S]*?)<\/h2>/g)];

    expect(headings).toHaveLength(1);
    expect(headings[0]?.[1]).toMatch(new RegExp(`\\sid="${props.headingId}"`));
    expect(textOf(headings[0]?.[2] ?? '')).toBe(props.title);
  });

  it('marks the header as a block of the shared reveal', () => {
    expect(html.match(/<header[^>]*>/)?.[0]).toMatch(/\sdata-reveal[\s>]/);
  });

  it('renders no other heading level', () => {
    expect(html).not.toMatch(/<h[13-6][\s>]/);
  });

  it('shows the decorative path with the anchor, hidden from assistive technology', () => {
    const hidden = [...html.matchAll(/<(\w+)[^>]*aria-hidden="true"[^>]*>([\s\S]*?)<\/\1>/g)].map(([, , content]) =>
      textOf(content ?? ''),
    );
    const path = hidden.find((text) => text.includes(props.anchor));

    expect(path).toBeDefined();
    expect(path).toBe('GET /seccion-de-prueba');
  });

  // docs/specs/018-design-system-v2.md, CA-8.
  describe('styles', () => {
    const styles = (sectionHeaderSource.match(/<style[^>]*>([\s\S]*?)<\/style>/)?.[1] ?? '').replace(/\/\*[\s\S]*?\*\//g, '');
    const rule = (selector: string) =>
      [...styles.matchAll(/([^{}]+)\{([^{}]*)\}/g)].find(([, s]) => s?.trim() === selector)?.[2] ?? '';

    it('colors the method with the success color and the path with the muted text, in mono', () => {
      expect(html).toMatch(/<span class="section-header-method[^"]*"[^>]*>GET<\/span>/);
      expect(rule('.section-header-method')).toMatch(/color:\s*var\(--color-success\)/);
      expect(rule('.section-header-path')).toMatch(/color:\s*var\(--color-text-muted\)/);
      expect(rule('.section-header-path')).toMatch(/font-family:\s*var\(--font-mono\)/);
      expect(rule('.section-header-path')).toMatch(/font-size:\s*var\(--text-mono-size\)/);
    });

    it('closes the header with the border color', () => {
      expect(rule('.section-header')).toMatch(/border-bottom:\s*var\(--border-width\) solid var\(--color-border\)/);
    });

    it('puts the path to the right of the title from 768px', () => {
      const wide = styles.match(/@media\s*\(min-width:\s*768px\)\s*\{([\s\S]*?\})\s*\}/)?.[1] ?? '';
      expect(wide).toMatch(/\.section-header\s*\{[^}]*flex-direction:\s*row/);
      expect(wide).toMatch(/justify-content:\s*space-between/);
    });

    it('uses no literal colors, sizes or spacing', () => {
      const values = [...styles.matchAll(/:\s*([^;{}]+);/g)].map(([, value]) => value ?? '');
      expect(values.filter((value) => /#[0-9a-f]{3,8}\b|\b(rgba?|hsla?)\(|\b\d*\.?\d+(px|rem|em|%|ms|s)\b/i.test(value))).toEqual([]);
    });
  });
});
