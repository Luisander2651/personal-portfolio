import { UI } from './i18n';

type ProfileMetaSource = { name: string; role: string; summary: string };

export type PageMeta = { title: string; description: string };

/** Builds the page title ("Name — Role") and description from the profile. */
export function getPageMeta({ name, role, summary }: ProfileMetaSource): PageMeta {
  return {
    title: `${name} — ${role}`,
    description: summary,
  };
}

/**
 * Title and description of the 404 page: one page for both languages, so the title names it in
 * Spanish and English (specs/013-not-found-page, 015-i18n CA-5.2).
 */
export function getNotFoundMeta({ name }: Pick<ProfileMetaSource, 'name'>): PageMeta {
  return {
    title: `${UI.es.notFound.title} · ${UI.en.notFound.title} — ${name}`,
    description: UI.es.notFound.line,
  };
}
