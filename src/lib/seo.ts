/*
 * Search engine and sharing metadata (specs/012-seo-metadata): canonical URL, sitemap,
 * robots.txt, schema.org Person and Open Graph tags. Everything derives from the site URL and
 * the profile, in the language of each home (specs/015-i18n).
 */
import { homePath, otherLocale } from './i18n';
import { DEFAULT_LOCALE, LOCALES, type Locale } from './locale';

type Site = string | URL;

/** Open Graph image of each language (public/) and their size (designs/012-seo-metadata). */
const OG_IMAGE = { path: { es: 'og-image.png', en: 'og-image-en.png' }, width: 1200, height: 630 };
const OG_LOCALE: Record<Locale, string> = { es: 'es_MX', en: 'en_US' };

/** Absolute URL of the home page of a language, with a trailing slash. */
export function canonicalUrl(site: Site, locale: Locale = DEFAULT_LOCALE): string {
  return new URL(homePath(locale), site).href;
}

export type AlternateLink = { hreflang: string; href: string };

/** `hreflang` alternates of both homes; the Spanish home is the default (CA-4.1). */
export function alternateLinks(site: Site): AlternateLink[] {
  return [
    ...LOCALES.map((locale) => ({ hreflang: locale, href: canonicalUrl(site, locale) })),
    { hreflang: 'x-default', href: canonicalUrl(site, DEFAULT_LOCALE) },
  ];
}

const escapeXml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

/** XML sitemap listing the given absolute URLs. */
export function sitemapXml(urls: readonly string[]): string {
  const entries = urls.map((url) => `  <url>\n    <loc>${escapeXml(url)}</loc>\n  </url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

/** robots.txt that allows every crawler and points to the sitemap. */
export function robotsTxt(site: Site): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`;
}

/** "Estado de México, México" → region "Estado de México", country "México". */
export function splitLocation(location: string): { region: string | undefined; country: string } {
  const parts = location.split(',').map((part) => part.trim());
  const country = parts.pop() ?? '';
  return { region: parts.length > 0 ? parts.join(', ') : undefined, country };
}

export type PersonProfile = {
  name: string;
  role: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
};

/** schema.org Person for the JSON-LD of the home page of a language. */
export function personJsonLd(
  { name, role, location, email, github, linkedin }: PersonProfile,
  site: Site,
  locale: Locale = DEFAULT_LOCALE,
) {
  const { region, country } = splitLocation(location);
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    jobTitle: role,
    url: canonicalUrl(site, locale),
    email: `mailto:${email}`,
    address: { '@type': 'PostalAddress', addressRegion: region, addressCountry: country },
    sameAs: [github, linkedin],
  };
}

export type OpenGraphTag = { property: string; content: string };

/** Open Graph tags of the home page of a language; the image alt is the page title ("Name — Role"). */
export function openGraphTags({
  title,
  description,
  siteName,
  site,
  locale = DEFAULT_LOCALE,
}: {
  title: string;
  description: string;
  siteName: string;
  site: Site;
  locale?: Locale;
}): OpenGraphTag[] {
  return [
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: siteName },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: canonicalUrl(site, locale) },
    { property: 'og:locale', content: OG_LOCALE[locale] },
    { property: 'og:locale:alternate', content: OG_LOCALE[otherLocale(locale)] },
    { property: 'og:image', content: new URL(`/${OG_IMAGE.path[locale]}`, site).href },
    { property: 'og:image:width', content: String(OG_IMAGE.width) },
    { property: 'og:image:height', content: String(OG_IMAGE.height) },
    { property: 'og:image:alt', content: title },
  ];
}
