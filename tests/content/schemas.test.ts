import { describe, expect, it } from 'vitest';
import {
  educationSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
  skillSchema,
} from '../../src/content/schemas';

type Schema = {
  safeParse: (data: unknown) => {
    success: boolean;
    error?: { issues: { path: PropertyKey[] }[] };
  };
};

const failingPaths = (schema: Schema, data: unknown) => {
  const result = schema.safeParse(data);
  return result.success ? [] : (result.error?.issues ?? []).map((issue) => issue.path.join('.'));
};

const without = (data: Record<string, unknown>, field: string) => {
  const { [field]: _omitted, ...rest } = data;
  return rest;
};

const validProfile = {
  name: 'Test Person',
  role: 'Test Role',
  location: 'Test City',
  email: 'person@example.com',
  github: 'https://github.com/example',
  linkedin: 'https://www.linkedin.com/in/example',
  summary: 'Test summary.',
  languages: [{ language: 'Español', level: 'Nativo' }],
  featuredStack: ['Tech'],
  availability: 'Disponible',
  intro: 'Intro',
  practicalExperience: ['Practice'],
  focusAreas: ['Focus'],
};

const validSkill = { category: 'Test category', order: 1, presentation: 'icons', items: ['Item'] };

const validProject = { name: 'Test project', order: 1, status: 'completed', featured: false, stack: ['Tech'] };

const validExperience = {
  company: 'Test company',
  position: 'Test position',
  order: 1,
  period: 'mayo – agosto de 2025',
  duration: '4 meses',
};

const validEducation = {
  degree: 'Test degree',
  specialization: 'Test specialization',
  institution: 'Test institution',
  institutionShort: 'TI',
  status: 'in-progress',
  order: 1,
  startYear: 2025,
  endYear: 2026,
};

const cases = [
  { name: 'profile', schema: profileSchema, valid: validProfile },
  { name: 'skills', schema: skillSchema, valid: validSkill },
  { name: 'projects', schema: projectSchema, valid: validProject },
  { name: 'experience', schema: experienceSchema, valid: validExperience },
  { name: 'education', schema: educationSchema, valid: validEducation },
];

const requiredFields: Record<string, string[]> = {
  profile: ['name', 'role', 'location', 'availability', 'intro', 'email', 'github', 'linkedin', 'summary', 'languages', 'featuredStack', 'practicalExperience', 'focusAreas'],
  skills: ['category', 'order', 'presentation', 'items'],
  projects: ['name', 'order', 'status', 'featured', 'stack'],
  experience: ['company', 'position', 'order', 'period'],
  education: ['degree', 'institution', 'institutionShort', 'status', 'order', 'startYear', 'endYear'],
};

describe('content schemas', () => {
  describe.each(cases)('$name', ({ name, schema, valid }) => {
    it('accepts a valid entry', () => {
      expect(failingPaths(schema, valid)).toEqual([]);
    });

    it.each(requiredFields[name] ?? [])('rejects an entry without "%s"', (field) => {
      expect(failingPaths(schema, without(valid, field))).toContain(field);
    });
  });

  describe('profile', () => {
    it('rejects an invalid email', () => {
      expect(failingPaths(profileSchema, { ...validProfile, email: 'not-an-email' })).toContain('email');
    });

    it.each(['github', 'linkedin'])('rejects an invalid %s URL', (field) => {
      expect(failingPaths(profileSchema, { ...validProfile, [field]: 'not a url' })).toContain(field);
    });

    it('rejects an empty language list', () => {
      expect(failingPaths(profileSchema, { ...validProfile, languages: [] })).toContain('languages');
    });

    it.each(['practicalExperience', 'focusAreas'])('rejects an empty %s list', (field) => {
      expect(failingPaths(profileSchema, { ...validProfile, [field]: [] })).toContain(field);
    });

    it('rejects an empty featured stack', () => {
      expect(failingPaths(profileSchema, { ...validProfile, featuredStack: [] })).toContain('featuredStack');
    });

    it('rejects a language without level', () => {
      const languages = [{ language: 'Español' }];
      expect(failingPaths(profileSchema, { ...validProfile, languages })).toContain('languages.0.level');
    });

    it('accepts a language without tag', () => {
      expect(failingPaths(profileSchema, validProfile)).toEqual([]);
    });

    it('keeps the tag of a language', () => {
      const languages = [{ language: 'Inglés', level: 'Test level', tag: 'B2' }];
      const result = profileSchema.safeParse({ ...validProfile, languages });
      expect(result.success && result.data.languages[0]).toEqual(languages[0]);
    });

    it('rejects an empty language tag', () => {
      const languages = [{ language: 'Inglés', level: 'Test level', tag: '' }];
      expect(failingPaths(profileSchema, { ...validProfile, languages })).toContain('languages.0.tag');
    });
  });

  describe('skills', () => {
    it('rejects an empty item list', () => {
      expect(failingPaths(skillSchema, { ...validSkill, items: [] })).toContain('items');
    });

    it.each([0, -1, 1.5])('rejects order %s', (order) => {
      expect(failingPaths(skillSchema, { ...validSkill, order })).toContain('order');
    });

    it.each(['icons', 'tags', 'text'])('accepts the %s presentation', (presentation) => {
      expect(failingPaths(skillSchema, { ...validSkill, presentation })).toEqual([]);
    });

    it('rejects an unknown presentation', () => {
      expect(failingPaths(skillSchema, { ...validSkill, presentation: 'logos' })).toContain('presentation');
    });
  });

  describe('projects', () => {
    it.each(['in-progress', 'in-production'])('accepts the %s status', (status) => {
      expect(failingPaths(projectSchema, { ...validProject, status })).toEqual([]);
    });

    it.each(['paused', 'degree-pending'])('rejects the %s status', (status) => {
      expect(failingPaths(projectSchema, { ...validProject, status })).toContain('status');
    });

    it('rejects an empty stack', () => {
      expect(failingPaths(projectSchema, { ...validProject, stack: [] })).toContain('stack');
    });

    it.each([true, false])('accepts featured %s', (featured) => {
      expect(failingPaths(projectSchema, { ...validProject, featured })).toEqual([]);
    });

    it.each(['true', 1, null])('rejects a non-boolean featured (%s)', (featured) => {
      expect(failingPaths(projectSchema, { ...validProject, featured })).toContain('featured');
    });

    it.each([0, -1, 1.5])('rejects order %s', (order) => {
      expect(failingPaths(projectSchema, { ...validProject, order })).toContain('order');
    });
  });

  describe('experience', () => {
    it('accepts an ongoing role without duration', () => {
      expect(failingPaths(experienceSchema, without(validExperience, 'duration'))).toEqual([]);
    });

    it('rejects an empty duration', () => {
      expect(failingPaths(experienceSchema, { ...validExperience, duration: '' })).toContain('duration');
    });

    it.each([0, -1, 1.5])('rejects order %s', (order) => {
      expect(failingPaths(experienceSchema, { ...validExperience, order })).toContain('order');
    });
  });

  describe('education', () => {
    it.each(['completed', 'degree-pending'])('accepts the %s status', (status) => {
      expect(failingPaths(educationSchema, { ...validEducation, status })).toEqual([]);
    });

    it.each(['dropped', 'in-production'])('rejects the %s status', (status) => {
      expect(failingPaths(educationSchema, { ...validEducation, status })).toContain('status');
    });

    it.each([0, -1, 1.5])('rejects order %s', (order) => {
      expect(failingPaths(educationSchema, { ...validEducation, order })).toContain('order');
    });

    it.each(['startYear', 'endYear'])('rejects a non-integer %s', (field) => {
      expect(failingPaths(educationSchema, { ...validEducation, [field]: 2025.5 })).toContain(field);
    });

    it('rejects an empty institutionShort', () => {
      expect(failingPaths(educationSchema, { ...validEducation, institutionShort: '' })).toContain('institutionShort');
    });

    it('accepts a degree without specialization', () => {
      expect(failingPaths(educationSchema, without(validEducation, 'specialization'))).toEqual([]);
    });

    it('rejects an empty specialization', () => {
      expect(failingPaths(educationSchema, { ...validEducation, specialization: '' })).toContain('specialization');
    });

    it('no longer has an expectedYear field', () => {
      expect(Object.keys(educationSchema.shape)).not.toContain('expectedYear');
    });
  });
});
