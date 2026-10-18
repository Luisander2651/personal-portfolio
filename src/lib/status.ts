import { UI } from './i18n';
import { DEFAULT_LOCALE, type Locale } from './locale';

/** Status of an entry that can be ongoing or finished (projects, education). */
export type EntryStatus = 'completed' | 'in-progress';

/** Visible label of a status, in the given language. */
export function statusLabel(status: EntryStatus, locale: Locale = DEFAULT_LOCALE): string {
  return UI[locale].status[status];
}
