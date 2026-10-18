import { SECTION_ANCHORS, SECTION_KEYS, UI } from './i18n';
import { DEFAULT_LOCALE, type Locale } from './locale';

/** A link of the main navigation: its visible label and the id of the section it leads to. */
export type NavLink = {
  label: string;
  anchor: string;
};

/** The sections of the home in page order, in the given language (specs/010-navigation, 015-i18n). */
export function navLinks(locale: Locale = DEFAULT_LOCALE): NavLink[] {
  return SECTION_KEYS.map((key) => ({ label: UI[locale].sections[key].navLabel, anchor: UI[locale].sections[key].anchor }));
}

/** The Spanish navigation links. */
export const NAV_LINKS: readonly NavLink[] = /* @__PURE__ */ navLinks(DEFAULT_LOCALE);

/** Anchors of the sections in page order: what client scripts need, without the interface texts. */
export function sectionAnchors(locale: Locale = DEFAULT_LOCALE): string[] {
  return SECTION_KEYS.map((key) => SECTION_ANCHORS[locale][key]);
}

/** First letter of each word of a name, uppercased ("Luis Mario Gutiérrez Valdovinos" → "LMGV"). */
export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter((word) => word !== '')
    .map((word) => word.charAt(0).toUpperCase())
    .join('');
}

/** A navigable section measured against the viewport (like `getBoundingClientRect`). */
export type MeasuredSection = {
  anchor: string;
  top: number;
  bottom: number;
};

/** The reading line sits at this fraction of the viewport height (designs/010-navigation). */
const READING_LINE = 1 / 3;

/** Scrolling stops at whole pixels while layout does not: the page can end a fraction below. */
const END_TOLERANCE = 1;

/**
 * Anchor of the section that crosses the reading line, or `null` when the line falls outside
 * every section (the hero). Once the end of the last section is in view, that section is the
 * active one even if it is too short to reach the line. Sections are in page order.
 */
export function pickActiveSection(sections: readonly MeasuredSection[], viewportHeight: number): string | null {
  const last = sections.at(-1);
  if (last && last.bottom <= viewportHeight + END_TOLERANCE && last.bottom > 0) return last.anchor;

  const line = viewportHeight * READING_LINE;
  return sections.find(({ top, bottom }) => top <= line && bottom > line)?.anchor ?? null;
}
