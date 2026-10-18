import type { APIRoute } from 'astro';
import { LOCALES } from '../lib/locale';
import { canonicalUrl, sitemapXml } from '../lib/seo';

/** Sitemap of the site: the home of each language (specs/012-seo-metadata, 015-i18n CA-4.4). */
export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Missing `site` in astro.config.mjs');
  return new Response(sitemapXml(LOCALES.map((locale) => canonicalUrl(site, locale))), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
