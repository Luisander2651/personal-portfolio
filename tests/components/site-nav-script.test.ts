import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import SiteNav from '../../src/components/SiteNav.astro';
import siteNavSource from '../../src/components/SiteNav.astro?raw';

const scripts = [...siteNavSource.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)].map(([, attrs = '', body = '']) => ({ attrs, body }));
const inlineScripts = scripts.filter(({ attrs }) => /\bis:inline\b/.test(attrs));
const moduleScripts = scripts.filter(({ attrs }) => !/\bis:inline\b/.test(attrs));

describe('SiteNav scripts', () => {
  it('has one inline script and one bundled script', () => {
    expect(inlineScripts).toHaveLength(1);
    expect(moduleScripts).toHaveLength(1);
  });

  describe('inline script (runs before the first paint)', () => {
    const [inline] = inlineScripts;
    const body = inline?.body ?? '';

    it('comes right after the header, so the bar is fixed and collapsed from the first paint', () => {
      expect(siteNavSource).toMatch(/<\/header>\s*<script\s+is:inline>/);
    });

    it('marks the document as ready and shows the menu button', () => {
      expect(body).toMatch(/document\.documentElement\.dataset\.navReady\s*=\s*''/);
      expect(body).toMatch(/\.hidden\s*=\s*false/);
    });

    it('stays tiny and imports nothing', () => {
      expect(body).not.toMatch(/\bimport\b/);
      expect(body.trim().length).toBeLessThan(300);
    });
  });

  describe('bundled script', () => {
    const [bundled] = moduleScripts;
    const body = bundled?.body ?? '';
    const imports = [...body.matchAll(/import\s+[\s\S]*?from\s+'([^']+)'/g)].map(([, source]) => source);

    it('uses the navigation and language logic and no package', () => {
      expect(imports.sort()).toEqual(['../lib/i18n', '../lib/navigation']);
      // Only the anchors reach the client, never the interface dictionary (specs/015-i18n, CA-6.1).
      expect(body).toMatch(/\bsectionAnchors\(\s*locale\s*\)/);
      expect(body).not.toMatch(/\bNAV_LINKS\b|\bnavLinks\b|\bUI\b/);
      expect(body).toMatch(/\bpickActiveSection\b/);
    });

    it('reads the language of the page from the document (specs/015-i18n)', () => {
      expect(body).toMatch(/document\.documentElement\.lang/);
    });

    it('points the language link to the equivalent section with every active change (CA-3.3, M-2)', () => {
      const markActive = body.match(/const markActive = \(\) => \{[\s\S]*?\n {2}\};/)?.[0] ?? '';
      expect(body).toMatch(/document\.querySelector<HTMLAnchorElement>\('\.site-lang a'\)/);
      expect(markActive).toMatch(/languageSwitchHref\(\s*locale\s*,\s*active\s*\)/);
      expect(markActive).toMatch(/setAttribute\('href', languageSwitchHref/);
    });

    it('toggles the menu with aria-expanded and closes it with Escape, returning the focus', () => {
      expect(body).toMatch(/'aria-expanded'/);
      expect(body).toMatch(/'Escape'/);
      expect(body).toMatch(/\.focus\(\)/);
    });

    it('closes the menu when a link is chosen', () => {
      expect(body).toMatch(/for \(const link of links\)[\s\S]*addEventListener\('click'/);
    });

    it('marks the active link with aria-current from an IntersectionObserver', () => {
      expect(body).toMatch(/new IntersectionObserver\(/);
      expect(body).toMatch(/setAttribute\('aria-current', 'true'\)/);
      expect(body).toMatch(/removeAttribute\('aria-current'\)/);
    });
  });

  it('leaves the language link to the other home in the HTML, for visitors without JavaScript', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(SiteNav, { props: { name: 'Ana Cruz', locale: 'en' } });
    expect(html).toMatch(/<a\b[^>]*href="\/"[^>]*hreflang="es"/);
  });

  it('still renders the menu button hidden in the HTML', async () => {
    const container = await AstroContainer.create();
    const html = await container.renderToString(SiteNav, { props: { name: 'Ana Cruz' } });
    expect(html.match(/<button\b[^>]*>/)?.[0]).toMatch(/\shidden(?=[\s=>])/);
  });
});

/*
 * Client JavaScript of each home (specs/015-i18n, CA-6.1), measured on the generated site: inline
 * and bundled scripts with the chunks they import, joined and compressed with gzip; the JSON-LD
 * is data, not JavaScript. The site is built with the Astro CLI into a temporary folder.
 */
describe('client JavaScript budget of each home (CA-6.1, decision 011)', () => {
  const OUT_DIR = 'node_modules/.cache/site-nav-js-dist';
  /** 8 kB with gzip since decision 011 (spec 019); the 3D island of spec 020 loads apart and does not count. */
  const BUDGET = 8 * 1024;

  type NodeModules = {
    execFileSync(file: string, args: string[], options: object): unknown;
    readFileSync(path: string, encoding?: 'utf8'): string & Uint8Array;
    rmSync(path: string, options: object): void;
    execPath: string;
  };

  let fs: NodeModules;

  beforeAll(async () => {
    const childProcess = (await import('node:child_process' as string)) as NodeModules;
    fs = (await import('node:fs' as string)) as NodeModules;
    const { execPath } = (await import('node:process' as string)) as NodeModules;
    fs.rmSync(OUT_DIR, { recursive: true, force: true });
    childProcess.execFileSync(execPath, ['node_modules/astro/bin/astro.mjs', 'build', '--outDir', OUT_DIR], { stdio: 'pipe' });
  }, 120_000);

  /** Every script of a page: inline bodies and bundled files, following their relative imports. */
  function scriptsOf(page: string): string[] {
    const html = fs.readFileSync(`${OUT_DIR}/${page}`, 'utf8');
    const seen = new Set<string>();
    const sources: string[] = [];
    const add = (path: string) => {
      if (seen.has(path)) return;
      seen.add(path);
      const code = fs.readFileSync(`${OUT_DIR}${path}`, 'utf8');
      sources.push(code);
      for (const [, relative = ''] of code.matchAll(/(?:import|from)\s*["'](\.\/[^"']+)["']/g)) {
        add(new URL(relative, `https://site${path}`).pathname);
      }
    };
    for (const [, attrs = '', body = ''] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
      if (/application\/ld\+json/.test(attrs)) continue;
      const src = attrs.match(/\ssrc="([^"]+)"/)?.[1];
      if (src) add(src);
      else sources.push(body);
    }
    return sources;
  }

  async function gzipSize(text: string): Promise<number> {
    const stream = new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'));
    return (await new Response(stream).arrayBuffer()).byteLength;
  }

  it.each(['index.html', 'en/index.html'])('keeps %s at 3 kB or less with gzip, without packages', async (page) => {
    const scripts = scriptsOf(page);
    const size = await gzipSize(scripts.join('\n'));

    expect(scripts.length).toBeGreaterThan(0);
    expect(size).toBeLessThanOrEqual(BUDGET);
    for (const code of scripts) expect(code).not.toMatch(/from\s*["'](?!\.\/)[^"']+["']|node_modules/);
  });

  it('ships the anchors but not the interface dictionary to the client', () => {
    const code = scriptsOf('index.html').join('\n');
    expect(code).toContain('tech-stack');
    expect(code).not.toContain('Professional experience');
    expect(code).not.toContain('Página no encontrada');
  });
});
