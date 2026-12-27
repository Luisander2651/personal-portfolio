import { describe, expect, it } from 'vitest';
import heroSource from '../../src/components/HomeHero.astro?raw';

/* Script and motion of the hero (docs/specs/019-hero.md, CA-6, CA-7 and CA-9). */

const withoutComments = (text: string) => text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
const script = withoutComments(heroSource.match(/<script(?![^>]*is:inline)[^>]*>([\s\S]*?)<\/script>/)?.[1] ?? '');
const styles = withoutComments(heroSource.match(/<style[^>]*>([\s\S]*?)<\/style>/)?.[1] ?? '');

/** Body of the first block whose prelude matches, including nested blocks. */
function blockBody(css: string, prelude: RegExp): string {
  const match = prelude.exec(css);
  if (!match) return '';
  const start = css.indexOf('{', match.index) + 1;
  let depth = 1;
  let index = start;
  while (index < css.length && depth > 0) {
    if (css[index] === '{') depth++;
    if (css[index] === '}') depth--;
    index++;
  }
  return css.slice(start, index - 1);
}

const motion = blockBody(styles, /@media\s*\(\s*prefers-reduced-motion:\s*no-preference\s*\)/);

describe('HomeHero script', () => {
  it('answers with the pure console logic, never writing HTML (CA-6)', () => {
    expect(script).toMatch(/import \{[^}]*\brespond\b[^}]*\} from '\.\.\/lib\/api-console'/);
    expect(script).not.toMatch(/innerHTML|outerHTML|insertAdjacentHTML|document\.write/);
    expect(script).toMatch(/textContent/);
    expect(script).toMatch(/createElement\('span'\)/);
  });

  it('makes no network request (CA-5)', () => {
    expect(script).not.toMatch(/\bfetch\(|XMLHttpRequest|WebSocket|sendBeacon/);
  });

  it('enables the controls, marks the pressed tab and shows the link to the section (CA-7)', () => {
    expect(script).toMatch(/\.disabled = false/);
    expect(script).toMatch(/setAttribute\('aria-pressed'/);
    expect(script).toMatch(/goto\.hidden = /);
  });

  it('writes the whole answer at once with reduced motion (CA-9)', () => {
    expect(script).toMatch(/matchMedia\('\(prefers-reduced-motion: reduce\)'\)/);
  });

  it('tilts the photo only with a fine pointer and without reduced motion, up to --tilt-max (CA-9)', () => {
    expect(script).toMatch(/matchMedia\('\(pointer: fine\)'\)/);
    expect(script).toMatch(/--tilt-max/);
  });

  it('shows the local time of the profile time zone with Intl', () => {
    expect(script).toMatch(/Intl\.DateTimeFormat/);
    expect(script).toMatch(/America\/Mexico_City/);
  });
});

describe('HomeHero entrance (CA-9)', () => {
  it('animates only inside prefers-reduced-motion: no-preference', () => {
    const outside = styles.replace(motion, '');
    expect(motion).not.toBe('');
    expect(outside).not.toMatch(/animation\s*:/);
    expect(outside).not.toMatch(/transition\s*:[^;]*transform/);
  });

  it('raises each word of the name with --duration-hero-word, staggered by --stagger', () => {
    const word = blockBody(motion, /\.hero-word > span\s*\{/);
    expect(word).toMatch(/animation:\s*hero-rise var\(--duration-hero-word\) var\(--ease-out\) both/);
    expect(word).toMatch(/animation-delay:\s*calc\(var\(--stagger\) \* var\(--i\)\)/);
    expect(blockBody(styles, /@keyframes hero-rise/)).toMatch(/transform:\s*translateY\(105%\)/);
  });

  it('unveils the photo with clip-path and --duration-photo', () => {
    expect(blockBody(motion, /\.hero-photo\s*\{/)).toMatch(/animation:\s*hero-unveil var\(--duration-photo\)/);
    expect(blockBody(styles, /@keyframes hero-unveil/)).toMatch(/clip-path:\s*inset\(100% 0 0 0 round var\(--radius-photo\)\)/);
  });

  it('blinks the caret with steps(2)', () => {
    expect(motion).toMatch(/animation:\s*hero-blink [^;]*steps\(2\) infinite/);
  });
});
