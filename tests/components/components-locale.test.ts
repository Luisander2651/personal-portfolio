import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import AboutSection from '../../src/components/AboutSection.astro';
import EducationSection from '../../src/components/EducationSection.astro';
import ExperienceSection from '../../src/components/ExperienceSection.astro';
import HomeHero from '../../src/components/HomeHero.astro';
import LanguagesSection from '../../src/components/LanguagesSection.astro';
import ProjectCard from '../../src/components/ProjectCard.astro';
import ProjectsSection from '../../src/components/ProjectsSection.astro';
import SectionHeader from '../../src/components/SectionHeader.astro';
import SiteFooter from '../../src/components/SiteFooter.astro';
import SiteNav from '../../src/components/SiteNav.astro';
import StatusBadge from '../../src/components/StatusBadge.astro';
import TechStackSection from '../../src/components/TechStackSection.astro';
import { SECTION_ANCHORS, SECTION_KEYS, UI } from '../../src/lib/i18n';

/*
 * The components take their interface texts from the dictionary of the page language
 * (specs/015-i18n, CA-1.3): rendered in `en`, every id, heading, label and accessible name is in
 * English. The Spanish output is covered by each component's own test.
 */

const textOf = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const attribute = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const headingOf = (html: string) => {
  const [, attrs = '', content = ''] = html.match(/<h2([^>]*)>([\s\S]*?)<\/h2>/) ?? [];
  return { id: attribute(attrs, 'id'), text: textOf(content) };
};

let container: AstroContainer;

beforeAll(async () => {
  container = await AstroContainer.create();
});

const en = UI.en;

/** A section rendered in English is anchored and titled in English. */
async function expectEnglishSection(component: Parameters<AstroContainer['renderToString']>[0], props: object, key: (typeof SECTION_KEYS)[number]) {
  const html = await container.renderToString(component, { props: { ...props, locale: 'en' } });
  const section = html.match(/<section[^>]*>/)?.[0] ?? '';
  const { anchor, title } = en.sections[key];

  expect(attribute(section, 'id')).toBe(anchor);
  expect(headingOf(html)).toEqual({ id: attribute(section, 'aria-labelledby'), text: title });
  expect(html).toMatch(new RegExp(`>GET</span> /${anchor}</p>`));
  return html;
}

describe('components in English', () => {
  it('SectionHeader shows the same decorative route in English', async () => {
    const html = await container.renderToString(SectionHeader, {
      props: { anchor: 'about', title: 'About me', headingId: 'about-title', locale: 'en' },
    });
    expect(textOf(html)).toBe('About meGET /about');
  });

  it('AboutSection', async () => {
    const html = await expectEnglishSection(AboutSection, { summary: 'Summary.', practicalExperience: ['A'], focusAreas: ['B'] }, 'about');
    const groups = [...html.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/g)].map(([, content]) => textOf(content ?? ''));
    expect(groups).toEqual([en.about.practicalExperience, en.about.focus]);
  });

  it('TechStackSection', async () => {
    const category = (id: string, items: string[]) => ({ id, data: { category: id, items } });
    await expectEnglishSection(TechStackSection, { icons: [category('Languages', ['TypeScript'])], tags: [], text: [] }, 'techStack');
  });

  it('ProjectsSection, ProjectCard and StatusBadge', async () => {
    const project = { id: 'en/a', body: '- Achievement.', data: { name: 'Project A', order: 1, status: 'in-progress', stack: ['Astro'] } };
    const html = await expectEnglishSection(ProjectsSection, { featured: [project], rest: [] }, 'projects');
    expect(html).toContain(en.status['in-progress']);

    const card = await container.renderToString(ProjectCard, {
      props: { order: 1, name: 'Project A', status: 'completed', achievements: [], stack: [], locale: 'en' },
    });
    expect(card).toContain(en.status.completed);

    for (const status of ['completed', 'in-progress'] as const) {
      const badge = await container.renderToString(StatusBadge, { props: { status, locale: 'en' } });
      expect(textOf(badge)).toBe(en.status[status]);
    }
  });

  it('ExperienceSection', async () => {
    const experience = { id: 'en/a', body: '- Achievement.', data: { company: 'Company', position: 'Role', period: '2024', duration: '1 year' } };
    await expectEnglishSection(ExperienceSection, { experiences: [experience] }, 'experience');
  });

  it('EducationSection', async () => {
    const entry = {
      id: 'en/a',
      data: { degree: 'Degree', specialization: 'Spec', institution: 'Institution', institutionShort: 'INS', status: 'completed', order: 1, startYear: 2020, endYear: 2023 },
    };
    const html = await expectEnglishSection(EducationSection, { entries: [entry] }, 'education');
    expect(html).toContain(en.status.completed);
  });

  it('LanguagesSection', async () => {
    await expectEnglishSection(LanguagesSection, { languages: [{ language: 'Spanish', level: 'Native' }] }, 'languages');
  });

  it('SiteNav: menu button, navigation name and the six English links', async () => {
    const html = await container.renderToString(SiteNav, { props: { name: 'Ana Cruz', locale: 'en' } });
    const button = html.match(/<button\b[^>]*>([\s\S]*?)<\/button>/)?.[1] ?? '';
    const nav = html.match(/<nav\b[^>]*>/)?.[0] ?? '';
    const main = html.match(/<nav\b[^>]*aria-label="Main"[\s\S]*?<\/nav>/)?.[0] ?? '';
    const links = [...main.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)];

    expect(textOf(button)).toBe(en.nav.menu);
    expect(attribute(nav, 'aria-label')).toBe(en.nav.label);
    expect(links.map(([, attrs = '']) => attribute(attrs, 'href'))).toEqual(SECTION_KEYS.map((key) => `#${SECTION_ANCHORS.en[key]}`));
    expect(links.map(([, , inner = '']) => textOf(inner).replace(/^\d+\s*/, ''))).toEqual(SECTION_KEYS.map((key) => en.sections[key].navLabel));
  });

  // docs/specs/019-hero.md, CA-8.
  it('HomeHero: actions, console and routes in English', async () => {
    const profile = {
      name: 'Ana',
      role: 'Engineer',
      location: 'City',
      stack: ['A'],
      email: 'ana@example.com',
      github: 'https://github.com/ana',
      linkedin: 'https://www.linkedin.com/in/ana',
    };
    const html = await container.renderToString(HomeHero, {
      props: {
        ...profile,
        availability: 'Available for new projects',
        intro: 'An intro.',
        consoleData: { profile, skills: [], projects: [], experience: [] },
        locale: 'en',
      },
    });
    const labels = [...html.matchAll(/<a\b[^>]*aria-label="([^"]*)"/g)].map(([, label]) => label);
    const tabs = [...html.matchAll(/data-endpoint="([^"]+)"/g)].map(([, path]) => path);
    const output = textOf(html.match(/<pre[^>]*>([\s\S]*?)<\/pre>/)?.[1] ?? '');

    expect(labels).toEqual([en.contact.github, en.contact.linkedin]);
    for (const label of [en.hero.emailMe, en.hero.viewProjects, en.hero.consoleLabel, en.hero.send, en.hero.goToSection]) {
      expect(textOf(html)).toContain(label);
    }
    expect(html).toContain(`aria-label="${en.hero.tryApi}"`);
    expect(html).toContain('href="#projects"');
    expect(html).toContain('href="#about"');
    expect(tabs).toEqual(['/profile', '/stack', '/projects', '/experience', '/contact']);
    expect(output.replace(/&quot;/g, '"')).toContain('"available": true');
  });

  it('SiteFooter: contact navigation and services in English', async () => {
    const html = await container.renderToString(SiteFooter, {
      props: { name: 'Ana', role: 'Engineer', email: 'ana@example.com', github: 'https://github.com/ana', linkedin: 'https://www.linkedin.com/in/ana', year: 2031, locale: 'en' },
    });
    expect(attribute(html.match(/<nav\b[^>]*>/)?.[0] ?? '', 'aria-label')).toBe(en.contact.label);
    expect(html).toContain(`aria-label="${en.contact.email}: ana@example.com"`);
  });
});

describe('interface texts in src/components', () => {
  const sources = import.meta.glob('/src/components/*.astro', { eager: true, query: '?raw', import: 'default' }) as Record<
    string,
    string
  >;
  const files = Object.keys(sources);

  const leaves = (value: unknown): string[] =>
    typeof value === 'string' ? [value] : Object.values(value as object).flatMap(leaves);
  // English anchors are also plain words of class names ("about", "projects"): only titles count.
  const englishTexts = leaves({ ...en, sections: Object.values(en.sections).map(({ title, navLabel }) => [title, navLabel]) });
  const texts = [...new Set([...leaves(UI.es), ...englishTexts])].filter((text) => text.length >= 4);
  const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  it.each(files)('%s writes none of the dictionary texts', (file: string) => {
    const source = (sources[file] ?? '')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/^\s*\/\/.*$/gm, '');
    // A text of the page sits in a string or between tags; names of types and classes do not count.
    const found = texts.filter((text) => new RegExp(`(?<=['"\`>]\\s*)${escape(text)}(?=\\s*['"\`<])`).test(source));
    expect(found).toEqual([]);
  });
});
