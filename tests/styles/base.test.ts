import { describe, expect, it } from 'vitest';
import baseCss from '../../src/styles/base.css?raw';

type Rules = Record<string, Record<string, string>>;

const normalize = (value: string) => value.replace(/\s+/g, ' ').trim();

/** Reads flat `selector { property: value; }` rules (base.css has no nested blocks). */
function parseRules(css: string): Rules {
  const rules: Rules = {};
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [, selector = '', body = ''] of withoutComments.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const declarations = rules[normalize(selector)] ?? {};
    for (const [, property = '', value = ''] of body.matchAll(/([\w-]+)\s*:\s*([^;]+);/g)) {
      declarations[property] = normalize(value);
    }
    rules[normalize(selector)] = declarations;
  }
  return rules;
}

const rules = parseRules(baseCss);

describe('base styles', () => {
  it('declares the dark color scheme on the document', () => {
    expect(rules[':root']).toMatchObject({ 'color-scheme': 'dark' });
  });

  // docs/specs/018-design-system-v2.md, CA-5: halo over the ink, no grid lines.
  it('paints the page background with the halo over the bg color, without grid lines', () => {
    expect(rules['body']).toMatchObject({
      'background-color': 'var(--color-bg)',
      'background-image': 'var(--page-halo)',
      'background-repeat': 'no-repeat',
    });
    expect(baseCss).not.toContain('--color-grid-line');
    expect(baseCss).not.toContain('--grid-size');
  });

  it('clips horizontal overflow of the page', () => {
    expect(rules['body']).toMatchObject({ 'overflow-x': 'clip' });
  });

  it('removes the default body margin', () => {
    expect(rules['body']).toMatchObject({ margin: '0' });
  });

  it('sets body text color and typography', () => {
    expect(rules['body']).toMatchObject({
      color: 'var(--color-text)',
      'font-family': 'var(--font-sans)',
      'font-size': 'var(--text-body-size)',
      'line-height': 'var(--text-body-line-height)',
      'font-weight': 'var(--text-body-weight)',
    });
  });

  it.each([
    ['h1', { 'font-size': 'var(--text-h1-size)', 'line-height': 'var(--text-h1-line-height)', 'font-weight': 'var(--text-h1-weight)', 'letter-spacing': 'var(--text-h1-tracking)' }],
    ['h2', { 'font-size': 'var(--text-h2-size)', 'line-height': 'var(--text-h2-line-height)', 'font-weight': 'var(--text-h2-weight)', 'letter-spacing': 'var(--text-h2-tracking)' }],
    ['h3', { 'font-size': 'var(--text-h3-size)', 'line-height': 'var(--text-h3-line-height)', 'font-weight': 'var(--text-h3-weight)', 'letter-spacing': 'var(--text-h3-tracking)' }],
    ['h4', { 'font-size': 'var(--text-h4-size)', 'line-height': 'var(--text-h4-line-height)', 'font-weight': 'var(--text-h4-weight)' }],
    ['p', { 'font-size': 'var(--text-body-size)', 'line-height': 'var(--text-body-line-height)', 'font-weight': 'var(--text-body-weight)' }],
    ['small', { 'font-size': 'var(--text-small-size)', 'line-height': 'var(--text-small-line-height)' }],
    ['code, kbd', { 'font-family': 'var(--font-mono)', 'font-size': 'var(--text-mono-size)', 'line-height': 'var(--text-mono-line-height)' }],
  ])('styles %s with all the tokens of its level', (selector, declarations) => {
    expect(rules[selector]).toEqual(declarations);
  });

  it('colors links with the link tokens', () => {
    expect(rules['a']).toMatchObject({ color: 'var(--color-link)' });
    expect(rules['a:hover']).toMatchObject({ color: 'var(--color-link-hover)' });
  });

  it('shows the focus ring on keyboard focus', () => {
    expect(rules[':focus-visible']).toEqual({
      outline: 'var(--focus-ring)',
      'outline-offset': 'var(--focus-ring-offset)',
    });
  });

  it('styles text selection with the selection tokens', () => {
    expect(rules['::selection']).toEqual({
      'background-color': 'var(--color-selection-bg)',
      color: 'var(--color-selection-text)',
    });
  });

  it('scrolls smoothly to anchors only without reduced motion', () => {
    const css = baseCss.replace(/\/\*[\s\S]*?\*\//g, '');
    const smooth = [...css.matchAll(/scroll-behavior\s*:\s*smooth/g)];

    expect(smooth).toHaveLength(1);
    expect(css).toMatch(
      /@media\s*\(\s*prefers-reduced-motion:\s*no-preference\s*\)\s*\{\s*html\s*\{\s*scroll-behavior:\s*smooth;\s*\}\s*\}/,
    );
  });

  it('keeps anchored sections clear of the fixed navigation bar', () => {
    expect(rules['html']).toMatchObject({ 'scroll-padding-top': 'calc(var(--nav-height) + var(--space-4))' });
    expect(rules['section[id]']).toBeUndefined();
  });

  it('uses no literal colors, sizes or durations', () => {
    const literals = Object.values(rules)
      .flatMap((declarations) => Object.values(declarations))
      .filter((value) => /#[0-9a-f]{3,8}\b|\b(rgba?|hsla?)\(|\b\d*\.?\d+(px|rem|em|vh|vw|%|ms|s)\b/i.test(value));
    expect(literals).toEqual([]);
  });
});
