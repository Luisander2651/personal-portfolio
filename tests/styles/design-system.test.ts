import { describe, expect, it } from 'vitest';
import designSystem from '../../designs/000-design-system/design.md?raw';

/* The design system in force is version 2 (docs/specs/018-design-system-v2.md, CA-1). */

const draftFiles = import.meta.glob('../../designs/000-design-system/design-v2.md', { query: '?raw' });
const sectionRows = (title: string) => {
  const section = designSystem.split(/^## /m).find((part) => new RegExp(`^${title}\\r?\\n`).test(part)) ?? '';
  return section.split('\n').filter((line) => line.startsWith('| `--'));
};

describe('design system in force', () => {
  it('is version 2, "Backend en vivo", approved', () => {
    expect(designSystem).toMatch(/^version: 2$/m);
    expect(designSystem).toMatch(/^status: approved$/m);
    expect(designSystem).toContain('# Sistema de diseño · versión 2');
    expect(designSystem).toContain('"Backend en vivo"');
  });

  it('keeps the spacing scale of version 1 and sets --space-8 to 72px', () => {
    const scale = Object.fromEntries(
      [...designSystem.matchAll(/^\| `(--space-\d)` \| fijo \| `([^`]+)`/gm)].map(([, token, value]) => [token, value]),
    );
    expect(scale).toEqual({
      '--space-1': '4px',
      '--space-2': '8px',
      '--space-3': '12px',
      '--space-4': '16px',
      '--space-5': '24px',
      '--space-6': '32px',
      '--space-7': '48px',
      '--space-8': '72px',
    });
  });

  it('has a "Tokens de transición" section with the version 1 tokens still in use', () => {
    expect(sectionRows('Tokens de transición').length).toBeGreaterThan(0);
  });

  it('no longer has a separate draft file', () => {
    expect(Object.keys(draftFiles)).toEqual([]);
  });
});
