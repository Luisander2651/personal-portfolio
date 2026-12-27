import { describe, expect, it } from 'vitest';
import heroSource from '../../src/components/HomeHero.astro?raw';

/* Styles of the hero (docs/specs/019-hero.md, CA-10). */

const styles = (heroSource.match(/<style[^>]*>([\s\S]*?)<\/style>/)?.[1] ?? '').replace(/\/\*[\s\S]*?\*\//g, '');
const rules = [...styles.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector = '', body = '']) => ({
  selector: selector.trim(),
  body,
}));
const rule = (selector: string) => rules.filter((item) => item.selector === selector).map(({ body }) => body).join(';');

describe('HomeHero styles', () => {
  it('uses no literal colors, sizes, spacing or durations', () => {
    const values = [...styles.replace(/@keyframes[\s\S]*?\}\s*\}/g, '').matchAll(/:\s*([^;{}]+);/g)].map(([, value]) => value ?? '');
    const literals = values.filter((value) =>
      /#[0-9a-f]{3,8}\b|\b(rgba?|hsla?)\(|\b\d*\.?\d+(px|rem|em|vh|svh|dvh|vw|ms|s)\b/i.test(value),
    );
    expect(literals).toEqual([]);
  });

  it('sets the name with the display scale', () => {
    const name = rule('.hero-name');
    for (const part of ['size', 'line-height', 'weight', 'tracking']) {
      expect(name).toContain(`var(--text-display-${part})`);
    }
  });

  // Console sizes of the reference: 32 px tabs, a 36 px field and a 28 px button, 12 px labels.
  it('gives the console controls the sizes of the reference', () => {
    expect(rule('.hero-tab')).toMatch(/min-height:\s*var\(--console-tab-height\)/);
    expect(rule('.hero-prompt input')).toMatch(/min-height:\s*var\(--console-input-height\)/);
    expect(rule('.hero-send')).toMatch(/min-height:\s*var\(--console-send-height\)/);
    for (const selector of ['.hero-tab', '.hero-send', '.hero-meta', '.hero-console-label']) {
      expect(rule(selector)).toMatch(/font-size:\s*var\(--text-mono-label-size\)/);
    }
  });

  it('gives the buttons the control height and the icon buttons a square of that size', () => {
    expect(rule('.hero-button')).toMatch(/min-height:\s*var\(--control-height\)/);
    expect(rule('.hero-icon-button')).toMatch(/width:\s*var\(--control-height\)/);
  });

  it('shows the focus ring of the system inside the field', () => {
    expect(rule('.hero-prompt:focus-within')).toMatch(/outline:\s*var\(--focus-ring\)/);
  });

  it.each([
    ['.hero-output :global(.hero-json-key)', '--color-json-key'],
    ['.hero-output :global(.hero-json-string)', '--color-json-string'],
    ['.hero-output :global(.hero-json-literal)', '--color-json-literal'],
    ['.hero-status-ok', '--color-success'],
    ['.hero-status-error', '--color-error'],
  ])('paints %s with %s, like the console window of the system', (selector, token) => {
    expect(rule(selector)).toMatch(new RegExp(`color:\\s*var\\(${token}\\)`));
  });

  it('frames the console and the photo with their tokens', () => {
    const console = rule('.hero-console');
    expect(console).toContain('var(--color-surface)');
    expect(console).toContain('var(--radius-lg)');
    expect(console).toContain('var(--shadow-float)');
    expect(rule('.hero-photo img')).toMatch(/border-radius:\s*var\(--radius-photo\)/);
    expect(rule('.hero-photo img')).toMatch(/height:\s*var\(--hero-photo-height\)/);
    expect(styles).toContain('var(--halo-lamp)');
  });

  // Like the reference: from 1024px the console leaves the flow, starts at the middle of the photo
  // and sticks out to the left, and the gap between columns is wider than that, so it never covers the text.
  it('lays the console over the photo from 1024px without covering the text', () => {
    const wide = styles.match(/@media \(min-width: 1024px\) \{([\s\S]*?)\n  \}/)?.[1] ?? '';
    const consoleRule = wide.match(/\.hero-console \{([^}]*)\}/)?.[1] ?? '';
    const inner = wide.match(/\.hero-inner \{([^}]*)\}/)?.[1] ?? '';

    expect(consoleRule).toMatch(/position:\s*absolute/);
    expect(consoleRule).toMatch(/top:\s*50%/);
    expect(consoleRule).toMatch(/left:\s*calc\(-1 \* var\(--space-8\)\)/);
    expect(inner).toMatch(/flex-wrap:\s*nowrap/);
    expect(inner).toMatch(/column-gap:\s*calc\(var\(--space-8\) \+ var\(--space-4\)\)/);
  });

  // Without border-box every border adds 2px and the buttons stop measuring --control-height.
  it('counts the borders inside the sizes', () => {
    expect(styles).toMatch(/\.hero,\s*\.hero \* \{\s*box-sizing:\s*border-box/);
  });

  // At 1024px a shrinking text column pushed the LinkedIn button to a second row.
  it('keeps the width of the text column from 1024px', () => {
    const wide = styles.match(/@media \(min-width: 1024px\) \{([\s\S]*?)\n  \}/)?.[1] ?? '';
    expect(wide.match(/\.hero-copy \{([^}]*)\}/)?.[1]).toMatch(/flex-shrink:\s*0/);
  });

  it('centers the text in one column and aligns it to the start from 1024px', () => {
    const wide = styles.match(/@media \(min-width: 1024px\) \{([\s\S]*?)\n  \}/)?.[1] ?? '';
    const wideCopy = wide.match(/\.hero-copy \{([^}]*)\}/)?.[1] ?? '';

    expect(rule('.hero-copy')).toMatch(/text-align:\s*center/);
    expect(rule('.hero-copy')).toMatch(/align-items:\s*center/);
    expect(rule('.hero-actions')).toMatch(/justify-content:\s*center/);
    expect(wideCopy).toMatch(/text-align:\s*start/);
    expect(wideCopy).toMatch(/align-items:\s*flex-start/);
  });

  it('writes the availability badge in the text font, like the status badge of the system', () => {
    expect(rule('.hero-availability')).not.toContain('--font-mono');
    expect(rule('.hero-availability')).toMatch(/font-weight:\s*var\(--text-mono-label-weight\)/);
  });
});
