/*
 * Languages of the site (specs/015-i18n): Spanish is the default, served at `/`; English is
 * served at `/en/`. The English entries of every content collection live in its `en/` folder,
 * so their ids start with `en/` and the Spanish ids stay as they were.
 */

export const LOCALES = ['es', 'en'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'es';

const ENGLISH_PREFIX = 'en/';

/** Locale of a content entry, from its id. */
export function localeOfId(id: string): Locale {
  return id.startsWith(ENGLISH_PREFIX) ? 'en' : 'es';
}

/** The entries of a collection written in the given locale. */
export function entriesForLocale<T extends { id: string }>(entries: readonly T[], locale: Locale): T[] {
  return entries.filter(({ id }) => localeOfId(id) === locale);
}

/** Id of an entry in the given locale, from its Spanish id. */
export function entryId(id: string, locale: Locale): string {
  return locale === 'en' ? `${ENGLISH_PREFIX}${id}` : id;
}
