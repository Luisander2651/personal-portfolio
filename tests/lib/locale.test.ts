import { describe, expect, it } from 'vitest';
import { DEFAULT_LOCALE, LOCALES, entriesForLocale, entryId, localeOfId } from '../../src/lib/locale';

const entries = [
  { id: 'dentissa-app' },
  { id: 'en/dentissa-app' },
  { id: 'hardware-store-inventory-api' },
  { id: 'en/hardware-store-inventory-api' },
];

describe('locale', () => {
  it('has Spanish as the default locale and offers Spanish and English', () => {
    expect(DEFAULT_LOCALE).toBe('es');
    expect(LOCALES).toEqual(['es', 'en']);
  });

  it('reads the locale of an entry from the en/ prefix of its id', () => {
    expect(localeOfId('profile')).toBe('es');
    expect(localeOfId('en/profile')).toBe('en');
    expect(localeOfId('english-notes')).toBe('es');
  });

  it('keeps only the Spanish entries for Spanish', () => {
    expect(entriesForLocale(entries, 'es').map(({ id }) => id)).toEqual(['dentissa-app', 'hardware-store-inventory-api']);
  });

  it('keeps only the English entries for English', () => {
    expect(entriesForLocale(entries, 'en').map(({ id }) => id)).toEqual([
      'en/dentissa-app',
      'en/hardware-store-inventory-api',
    ]);
  });

  it('builds the id of an entry in each locale', () => {
    expect(entryId('profile', 'es')).toBe('profile');
    expect(entryId('profile', 'en')).toBe('en/profile');
  });
});
