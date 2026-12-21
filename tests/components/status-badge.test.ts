import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import StatusBadge from '../../src/components/StatusBadge.astro';
import statusBadgeSource from '../../src/components/StatusBadge.astro?raw';

type Rule = { selector: string; body: string };

const LITERAL = /#[0-9a-f]{3,8}\b|\b(rgba?|hsla?)\(|\b\d*\.?\d+(px|rem|em|vh|svh|dvh|vw|%|ms|s)\b/i;

const styles = (statusBadgeSource.match(/<style[^>]*>([\s\S]*?)<\/style>/)?.[1] ?? '').replace(/\/\*[\s\S]*?\*\//g, '');
const rules: Rule[] = [...styles.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector = '', body = '']) => ({
  selector: selector.trim(),
  body,
}));
const textOf = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const STATUSES = ['completed', 'in-progress', 'in-production', 'degree-pending'];

describe('StatusBadge', () => {
  const rendered: Record<string, string> = {};

  beforeAll(async () => {
    const container = await AstroContainer.create();
    for (const status of STATUSES) {
      rendered[status] = await container.renderToString(StatusBadge, { props: { status } });
    }
  });

  it.each([
    ['completed', 'Finalizado'],
    ['in-progress', 'En curso'],
    ['in-production', 'En producción'],
    ['degree-pending', 'Título en trámite'],
  ])('shows the visible label of %s', (status, label) => {
    expect(textOf(rendered[status] ?? '')).toBe(label);
  });

  it.each(STATUSES)('marks the %s variant and hides its dot from assistive technology', (status) => {
    const html = rendered[status] ?? '';

    expect(html).toMatch(new RegExp(`class="[^"]*status-badge--${status}`));
    expect(html).toMatch(/<span[^>]*class="[^"]*status-badge-dot[^"]*"[^>]*aria-hidden="true"|<span[^>]*aria-hidden="true"[^>]*class="[^"]*status-badge-dot/);
  });

  describe('styles', () => {
    it('uses no literal colors, sizes, spacing or durations', () => {
      const values = [...styles.matchAll(/:\s*([^;{}]+);/g)].map(([, value]) => value ?? '');
      expect(values.filter((value) => LITERAL.test(value))).toEqual([]);
    });

    // docs/specs/018-design-system-v2.md, CA-6.
    it.each(['--badge-height', '--badge-padding-x', '--badge-font-size', '--radius-full', '--status-dot-size', '--font-mono'])(
      'uses the %s token',
      (token) => {
        expect(styles).toContain(`var(${token})`);
      },
    );

    it.each([
      ['completed', 'success'],
      ['in-progress', 'warning'],
      ['in-production', 'success'],
      ['degree-pending', 'warning'],
    ])('paints the %s variant with the %s colors', (status, tone) => {
      const body = rules
        .filter(({ selector }) => selector.includes(`status-badge--${status}`))
        .map(({ body }) => body)
        .join(';');

      expect(body).toMatch(new RegExp(`--status-color:\\s*var\\(--color-${tone}\\)`));
    });

    it('tints the background and the border from the state color with color-mix', () => {
      const base = rules.find(({ selector }) => selector === '.status-badge')?.body ?? '';

      expect(base).toMatch(/color:\s*var\(--status-color\)/);
      expect(base).toMatch(
        /background-color:\s*color-mix\(in srgb, var\(--status-color\) var\(--status-bg-mix\), transparent\)/,
      );
      expect(base).toMatch(
        /border:\s*var\(--border-width\) solid color-mix\(in srgb, var\(--status-color\) var\(--status-border-mix\), transparent\)/,
      );
    });
  });

  // docs/specs/018-design-system-v2.md, CA-7.
  describe('pulse', () => {
    const raw = statusBadgeSource.replace(/\/\*[\s\S]*?\*\//g, '');
    const motionBlock = raw.match(/@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*\{([\s\S]*?\})\s*\}/)?.[1] ?? '';

    it('animates only the in-production dot, with the pulse duration, inside no-preference', () => {
      const animated = [...motionBlock.matchAll(/([^{}]+)\{([^{}]*animation[^{}]*)\}/g)];

      expect(animated).toHaveLength(1);
      expect(animated[0]?.[1]?.trim()).toMatch(/^\.status-badge--in-production \.status-badge-dot$/);
      expect(animated[0]?.[2]).toMatch(/animation:\s*status-badge-pulse var\(--duration-pulse\) var\(--ease-out\) infinite/);
    });

    it('declares no animation outside the no-preference block', () => {
      expect(raw.replace(motionBlock, '')).not.toMatch(/animation\s*:/);
    });

    it('grows the halo with box-shadow from the state color to transparent', () => {
      const keyframes = raw.match(/@keyframes status-badge-pulse\s*\{([\s\S]*?\})\s*\}/)?.[1] ?? '';

      expect(keyframes).toMatch(/box-shadow:\s*0 0 0 0 var\(--status-color\)/);
      expect(keyframes).toMatch(/box-shadow:\s*0 0 0 var\(--status-dot-size\) transparent/);
    });
  });
});
