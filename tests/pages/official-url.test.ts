import { beforeAll, describe, expect, it } from 'vitest';

/*
 * Official URL of the site (docs/specs/017-official-url.md, CA-1 to CA-3), checked on the generated
 * files: the site is built with the Astro CLI into a temporary folder.
 */

const OUT_DIR = 'node_modules/.cache/official-url-dist';
const SITE = 'https://personal-portfolio-sander18.vercel.app';
const OLD_HOST = 'lemon-three-51';
const PAGES = { es: 'index.html', en: 'en/index.html' } as const;
const HOMES = { es: `${SITE}/`, en: `${SITE}/en/` } as const;

type NodeModules = {
  execFileSync(file: string, args: string[], options: object): unknown;
  readFileSync(path: string, encoding: 'utf8' | 'latin1'): string;
  readdirSync(path: string, options: { recursive: true }): string[];
  rmSync(path: string, options: object): void;
  execPath: string;
};

const files: Record<string, string> = {};
/** Raw bytes (as latin1 text) of the images of the hero, by served path. */
const images: Record<string, string> = {};
const attribute = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const tagsOf = (html: string, pattern: RegExp) => [...html.matchAll(pattern)].map(([tag]) => tag);

beforeAll(async () => {
  const childProcess = (await import('node:child_process' as string)) as NodeModules;
  const fs = (await import('node:fs' as string)) as NodeModules;
  const { execPath } = (await import('node:process' as string)) as NodeModules;
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  childProcess.execFileSync(execPath, ['node_modules/astro/bin/astro.mjs', 'build', '--outDir', OUT_DIR], { stdio: 'pipe' });
  for (const entry of fs.readdirSync(OUT_DIR, { recursive: true })) {
    const path = String(entry).replace(/\\/g, '/');
    if (/\.(html|xml|txt|json|webmanifest)$/.test(path)) files[path] = fs.readFileSync(`${OUT_DIR}/${path}`, 'utf8');
    if (/^_astro\/.*\.(webp|avif|jpe?g|png)$/.test(path)) images[`/${path}`] = fs.readFileSync(`${OUT_DIR}/${path}`, 'latin1');
  }
}, 120_000);

describe('official URL in the pages (CA-1)', () => {
  it.each(Object.entries(PAGES))('uses the official URL for the canonical, og:url and og:image of %s', (locale, page) => {
    const html = files[page]!;
    const home = HOMES[locale as keyof typeof HOMES];
    expect(attribute(tagsOf(html, /<link rel="canonical"[^>]*>/g)[0]!, 'href')).toBe(home);
    expect(attribute(tagsOf(html, /<meta property="og:url"[^>]*>/g)[0]!, 'content')).toBe(home);
    expect(attribute(tagsOf(html, /<meta property="og:image"[^>]*>/g)[0]!, 'content')).toMatch(new RegExp(`^${SITE}/`));
  });

  it.each(Object.values(PAGES))('points the three hreflang links of %s to the official URL', (page) => {
    const links = Object.fromEntries(
      tagsOf(files[page]!, /<link rel="alternate"[^>]*>/g).map((tag) => [attribute(tag, 'hreflang'), attribute(tag, 'href')]),
    );
    expect(links).toEqual({ es: HOMES.es, en: HOMES.en, 'x-default': HOMES.es });
  });

  it('leaves the old URL out of every generated file', () => {
    expect(Object.keys(files).length).toBeGreaterThan(0);
    for (const [path, content] of Object.entries(files)) expect(content, path).not.toContain(OLD_HOST);
  });
});

describe('official URL in robots.txt and the sitemap (CA-2)', () => {
  it('points robots.txt to the sitemap on the official URL', () => {
    expect(files['robots.txt']).toContain(`Sitemap: ${SITE}/sitemap.xml`);
  });

  it('lists both homes on the official URL in the sitemap', () => {
    const locs = [...files['sitemap.xml']!.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc);
    expect(locs).toEqual([HOMES.es, HOMES.en]);
  });
});

describe('official URL in the Person JSON-LD (CA-3)', () => {
  it.each(Object.entries(PAGES))('gives the official URL of %s as the person url', (locale, page) => {
    const json = files[page]!.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
    expect(JSON.parse(json!).url).toBe(HOMES[locale as keyof typeof HOMES]);
  });
});

describe('self-hosted fonts in the generated pages (docs/specs/018-design-system-v2.md, CA-4)', () => {
  it.each(Object.values(PAGES))('loads every @font-face of %s from the site itself', (page) => {
    const faces = [...files[page]!.matchAll(/@font-face\{[^}]*\}/g)].map(([face]) => face);
    expect(faces.some((face) => face.includes('Bricolage Grotesque'))).toBe(true);
    expect(faces.some((face) => face.includes('JetBrains Mono'))).toBe(true);
    for (const face of faces) {
      for (const [, url] of face.matchAll(/url\("?([^")]+)"?\)/g)) expect(url).toMatch(/^\/_astro\/fonts\//);
    }
  });

  it.each(Object.values(PAGES))('links no stylesheet or font of another domain in %s', (page) => {
    const external = tagsOf(files[page]!, /<link\b[^>]*>/g).filter(
      (tag) => /rel="(stylesheet|preload|preconnect)"/.test(tag) && /href="https?:\/\//.test(tag),
    );
    expect(external).toEqual([]);
  });
});

describe('photo of the hero (docs/specs/019-hero.md, CA-3)', () => {
  it.each(Object.values(PAGES))('serves the photo of %s optimized from the site, described and loaded first', (page) => {
    const image = tagsOf(files[page]!, /<img\b[^>]*>/g)[0] ?? '';
    expect(attribute(image, 'src')).toMatch(/^\/_astro\/.+\.webp$/);
    expect(attribute(image, 'alt')).toBeTruthy();
    expect(attribute(image, 'fetchpriority')).toBe('high');
    expect(Number(attribute(image, 'width'))).toBeGreaterThan(0);
    expect(Number(attribute(image, 'height'))).toBeGreaterThan(0);
  });

  it('publishes the photo without EXIF, GPS or XMP metadata', () => {
    const src = attribute(tagsOf(files[PAGES.es]!, /<img\b[^>]*>/g)[0] ?? '', 'src') ?? '';
    const bytes = images[src];
    expect(bytes, src).toBeDefined();
    for (const marker of ['Exif', 'EXIF', 'GPS', 'XMP ', 'http://ns.adobe.com/xap']) expect(bytes).not.toContain(marker);
  });
});
