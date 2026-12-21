// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  // Public URL (docs/specs/017-official-url.md, replaces specs/012-seo-metadata): canonical, sitemap, robots.txt and Open Graph derive from it.
  site: 'https://personal-portfolio-sander18.vercel.app',
  output: 'static',
  // Self-hosted design system fonts, version 2 (designs/000-design-system/design.md, "Carga de fuentes").
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Bricolage Grotesque',
      cssVariable: '--font-bricolage',
      weights: ['400 800'],
      styles: ['normal'],
      subsets: ['latin'],
      display: 'swap',
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      weights: ['400 600'],
      styles: ['normal'],
      subsets: ['latin'],
      display: 'swap',
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
    },
  ],
});
