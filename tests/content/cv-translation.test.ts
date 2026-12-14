import { describe, expect, it } from 'vitest';
import cvEsSource from '../../docs/cv.md?raw';
import cvEnSource from '../../docs/cv.en.md?raw';

/*
 * docs/cv.en.md is a faithful translation of docs/cv.md (specs/015-i18n, CA-2.2): same
 * structure and counts, and the data that is never translated is identical.
 */

type CvLabels = { email: string; github: string; linkedin: string };

const LABELS: Record<'es' | 'en', CvLabels> = {
  es: { email: 'Correo', github: 'GitHub', linkedin: 'LinkedIn' },
  en: { email: 'Email', github: 'GitHub', linkedin: 'LinkedIn' },
};

const normalize = (source: string) => source.replace(/\r\n/g, '\n');

/** Bodies of the level-2 sections, in order (summary, skills, projects, experience, education, languages). */
const sectionsOf = (cv: string) => cv.split('\n## ').slice(1).map((section) => section.slice(section.indexOf('\n') + 1));

/** Blocks under each level-3 heading of a section: heading and body. */
const blocksOf = (section: string) =>
  section
    .split('\n### ')
    .slice(1)
    .map((block) => {
      const newline = block.indexOf('\n');
      return { heading: block.slice(0, newline), body: block.slice(newline + 1) };
    });

/** Items of a comma-separated list, ignoring the commas inside parentheses. */
const listItems = (line: string) => {
  const items: string[] = [];
  let depth = 0;
  let current = '';
  for (const character of line) {
    if (character === '(') depth += 1;
    if (character === ')') depth -= 1;
    if (character === ',' && depth === 0) {
      items.push(current.trim());
      current = '';
    } else {
      current += character;
    }
  }
  return [...items, current.trim()];
};

const bullets = (text: string) => text.split('\n').filter((line) => line.startsWith('- '));
const years = (text: string) => text.match(/\d{4}/g) ?? [];
const field = (cv: string, label: string) => cv.match(new RegExp(`\\*\\*${label}:\\*\\* (.+)\\n`))?.[1];

function parseCv(source: string, labels: CvLabels) {
  const cv = normalize(source);
  const [summary = '', skills = '', projects = '', experience = '', education = '', languages = ''] = sectionsOf(cv);

  return {
    name: cv.match(/^# (.+)\n/)?.[1],
    email: field(cv, labels.email),
    github: field(cv, labels.github),
    linkedin: field(cv, labels.linkedin),
    summary: summary.trim(),
    skills: blocksOf(skills).map(({ body }) => listItems(body.split('\n')[0] ?? '')),
    projects: blocksOf(projects).map(({ heading, body }) => ({
      name: heading.replace(/\s*\*\(.*\)\*$/, ''),
      stack: body.match(/\*\*Stack:\*\* (.+)\n/)?.[1],
      achievements: bullets(body).length,
    })),
    experience: blocksOf(experience).map(({ heading, body }) => ({
      company: heading.split(' — ')[0],
      years: years(body),
      achievements: bullets(body).length,
    })),
    education: [...education.matchAll(/- \*\*.+\*\*(?: \(.+\))?\n {2}(.+) \((.+)\) — \*(\d{4}) – (\d{4}) · .+\*\n/g)].map(
      ([, institution, short, start, end]) => ({ institution, short, start, end }),
    ),
    languages: bullets(languages).map((line) => line.match(/\(([^)]+)\)$/)?.[1]),
  };
}

const es = parseCv(cvEsSource, LABELS.es);
const en = parseCv(cvEnSource, LABELS.en);

describe('docs/cv.en.md', () => {
  it('keeps name, email, GitHub and LinkedIn of cv.md', () => {
    expect(en.name).toBe(es.name);
    expect(en.email).toBe(es.email);
    expect(en.github).toBe(es.github);
    expect(en.linkedin).toBe(es.linkedin);
    expect(en.email).toBeTruthy();
  });

  it('has a translated professional summary', () => {
    expect(en.summary).not.toBe('');
    expect(en.summary).not.toBe(es.summary);
  });

  it('has the same skill categories with the same number of items', () => {
    expect(es.skills).toHaveLength(10);
    expect(en.skills.map((items) => items.length)).toEqual(es.skills.map((items) => items.length));
  });

  it('keeps project names and stacks, with the same number of achievements', () => {
    expect(es.projects).toHaveLength(4);
    expect(en.projects).toEqual(es.projects);
  });

  it('keeps the company and the years of the experience, with the same number of achievements', () => {
    expect(es.experience).toHaveLength(2);
    expect(en.experience).toEqual(es.experience);
  });

  it('keeps institution, abbreviation and years of each education entry', () => {
    expect(es.education).toHaveLength(2);
    expect(en.education).toEqual(es.education);
  });

  it('has the same languages, keeping the B2 level', () => {
    expect(es.languages).toHaveLength(2);
    expect(en.languages).toHaveLength(es.languages.length);
    expect(en.languages[1]).toBe('B2');
  });
});
