// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://luismario.dev',
  trailingSlash: 'ignore',
  build: { assets: 'assets' },
  // Las páginas enlazadas se descargan solo al pasar el cursor por el enlace.
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
