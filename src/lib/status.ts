import { UI } from './i18n';
import { DEFAULT_LOCALE, type Locale } from './locale';

/** Status of a project or an education entry; the content schemas say which ones each accepts. */
export type EntryStatus = 'completed' | 'in-progress' | 'in-production' | 'degree-pending';

/** Visible label of a status, in the given language. */
export function statusLabel(status: EntryStatus, locale: Locale = DEFAULT_LOCALE): string {
  return UI[locale].status[status];
}
