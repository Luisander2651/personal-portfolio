import { z } from 'astro/zod';

const text = z.string().min(1);
const nonEmptyList = <T extends z.ZodType>(item: T) => z.array(item).min(1);
const position = z.int().positive();
/** Each collection only accepts the statuses that make sense for it (docs/specs/016-cv-update.md). */
const projectStatus = z.enum(['completed', 'in-progress', 'in-production']);
const educationStatus = z.enum(['completed', 'in-progress', 'degree-pending']);
/** How a skill category is shown in the tech stack section. */
const presentation = z.enum(['icons', 'tags', 'text']);

export const profileSchema = z.object({
  name: text,
  role: text,
  location: text,
  /** Availability badge of the hero (docs/specs/019-hero.md). */
  availability: text,
  /** Short introduction below the name in the hero. */
  intro: text,
  email: z.email(),
  github: z.url(),
  linkedin: z.url(),
  summary: text,
  languages: nonEmptyList(z.object({ language: text, level: text, tag: text.optional() })),
  featuredStack: nonEmptyList(text),
  practicalExperience: nonEmptyList(text),
  focusAreas: nonEmptyList(text),
});

export const skillSchema = z.object({
  category: text,
  order: position,
  presentation,
  items: nonEmptyList(text),
});

/** The entry body holds the project achievements. */
export const projectSchema = z.object({
  name: text,
  order: position,
  status: projectStatus,
  /** Part of the featured block of the projects section. */
  featured: z.boolean(),
  stack: nonEmptyList(text),
});

/** The entry body holds the achievements in the role. */
export const experienceSchema = z.object({
  company: text,
  position: text,
  order: position,
  /** Months and year of the role, as written in the CV. */
  period: text,
  /** Omitted in an ongoing role. */
  duration: text.optional(),
});

export const educationSchema = z.object({
  degree: text,
  /** Omitted when the degree name already says it. */
  specialization: text.optional(),
  institution: text,
  /** Short name of the institution, shown next to the full one. */
  institutionShort: text,
  status: educationStatus,
  order: position,
  startYear: z.int(),
  /** Year the studies ended or are expected to end. */
  endYear: z.int(),
});
