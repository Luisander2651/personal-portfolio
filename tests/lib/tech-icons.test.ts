import { describe, expect, it } from 'vitest';
import techIconsSource from '../../src/lib/tech-icons.ts?raw';
import { getTechIcon } from '../../src/lib/tech-icons';

type SkillFrontmatter = { category: string; presentation: string; items: string[] };

const skills = Object.values(
  import.meta.glob<{ frontmatter: SkillFrontmatter }>('/src/content/skills/*.md', { eager: true }),
).map(({ frontmatter }) => frontmatter);

const iconItems = skills.filter(({ presentation }) => presentation === 'icons').flatMap(({ items }) => items);

const LINE_ICONS = [
  'Java',
  'SQL',
  'APIs REST',
  'WebSockets',
  'WebHooks',
  'OAuth 2.0',
  'Azure App Service',
  'rate limiting',
  'PHPUnit',
  'Pest',
];

const NEW_ICONS = [
  ['Hono', 'logo', 'hono'],
  ['React', 'logo', 'react'],
  ['Astro', 'logo', 'astro'],
  ['Tailwind CSS', 'logo', 'tailwindcss'],
  ['Cloudflare D1 (SQLite)', 'logo', 'sqlite'],
  ['Drizzle ORM', 'logo', 'drizzle'],
  ['Flyway', 'logo', 'flyway'],
  ['DigitalOcean', 'logo', 'digitalocean'],
  ['Cloudflare (Workers, D1, R2)', 'logo', 'cloudflare'],
  ['Vercel', 'logo', 'vercel'],
  ['Laravel Sanctum', 'logo', 'laravel'],
  ['Vitest', 'logo', 'vitest'],
  ["Linux (UFW, Let's Encrypt)", 'logo', 'linux'],
  ['OAuth 2.0', 'line', 'key'],
  ['JWT', 'logo', 'jsonwebtokens'],
  ['JUnit', 'logo', 'junit5'],
  ['Azure App Service', 'line', 'cloud'],
  ['rate limiting', 'line', 'gauge'],
  ['PHPUnit', 'line', 'check'],
  ['Pest', 'line', 'check'],
] as const;

describe('tech icons', () => {
  describe('icons of the CV update (docs/specs/016-cv-update.md, CA-4)', () => {
    it.each(NEW_ICONS)('draws "%s" as %s "%s"', (item, kind, slug) => {
      const icon = getTechIcon(item);

      expect(icon.kind).toBe(kind);
      expect(icon.slug).toBe(slug);
      expect(icon.paths.length).toBeGreaterThan(0);
      for (const path of icon.paths) {
        expect(path.trim()).not.toBe('');
        expect(path).toMatch(/^[Mm]/);
      }
    });
  });

  it('reads the 45 items of the icon categories', () => {
    expect(iconItems).toHaveLength(45);
  });

  it.each(iconItems)('has an icon for "%s"', (item) => {
    expect(() => getTechIcon(item)).not.toThrow();
  });

  it.each(iconItems)('uses the kind of the design table for "%s"', (item) => {
    expect(getTechIcon(item).kind).toBe(LINE_ICONS.includes(item) ? 'line' : 'logo');
  });

  it('uses 35 logos and 10 line icons', () => {
    const kinds = iconItems.map((item) => getTechIcon(item).kind);

    expect(kinds.filter((kind) => kind === 'logo')).toHaveLength(35);
    expect(kinds.filter((kind) => kind === 'line')).toHaveLength(10);
  });

  it('gives "Android nativo (Java, Kotlin)" the Android logo', () => {
    expect(getTechIcon('Android nativo (Java, Kotlin)').slug).toBe('android');
  });

  it.each(iconItems)('draws "%s" with non-empty paths and no colors', (item) => {
    const { paths } = getTechIcon(item);

    expect(paths.length).toBeGreaterThan(0);
    for (const path of paths) {
      expect(path).toMatch(/^[Mm]/);
      expect(path).not.toMatch(/#|rgb|hsl|fill|stroke|url\(/i);
    }
  });

  it('documents the source and license of the logos', () => {
    expect(techIconsSource).toMatch(/Simple Icons/);
    expect(techIconsSource).toMatch(/16\.31\.0/);
    expect(techIconsSource).toMatch(/CC0/);
  });

  describe('English names (specs/015-i18n)', () => {
    const files = (pattern: Record<string, { frontmatter: SkillFrontmatter }>): Record<string, SkillFrontmatter> =>
      Object.fromEntries(Object.entries(pattern).map(([path, { frontmatter }]) => [path.split('/').at(-1) ?? path, frontmatter]));
    const spanish = files(import.meta.glob<{ frontmatter: SkillFrontmatter }>('/src/content/skills/*.md', { eager: true }));
    const english = files(import.meta.glob<{ frontmatter: SkillFrontmatter }>('/src/content/skills/en/*.md', { eager: true }));
    const pairs = Object.entries(english)
      .filter(([, { presentation }]) => presentation === 'icons')
      .flatMap(([file, { items }]) => items.map((item, index) => [item, spanish[file]?.items[index] ?? ''] as const));

    it('pairs the 45 English items with their Spanish names', () => {
      expect(pairs).toHaveLength(45);
    });

    it.each(pairs)('draws "%s" with the icon of "%s"', (item, spanishItem) => {
      expect(getTechIcon(item)).toBe(getTechIcon(spanishItem));
    });
  });

  it('throws for an item without icon', () => {
    expect(() => getTechIcon('Tecnología desconocida')).toThrow(/Tecnología desconocida/);
  });
});
