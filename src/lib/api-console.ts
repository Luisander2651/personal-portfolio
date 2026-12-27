/*
 * Mock API of the hero console (docs/specs/019-hero.md). Pure logic: no DOM, no network.
 * Every answer comes from the content collections, passed in as `ConsoleData`.
 * The route typed by the visitor is the first input of the site (S-02): `normalizePath`
 * validates it before anything else uses it, and an invalid entry is never echoed back.
 */
import { SECTION_ANCHORS } from './i18n';
import type { Locale } from './locale';

export const MAX_PATH_LENGTH = 40;

/** Letters, digits, `/`, `-` and `_`, after trimming and lowercasing. */
const VALID_PATH = /^[a-z0-9/_-]*$/;

export type ConsoleData = {
  profile: {
    name: string;
    role: string;
    location: string;
    stack: string[];
    email: string;
    github: string;
    linkedin: string;
  };
  skills: { category: string; count: number }[];
  projects: { name: string; status: string }[];
  experience: { company: string; period: string }[];
};

export type TokenKind = 'punct' | 'key' | 'string' | 'literal';
export type Token = { text: string; kind: TokenKind };

export type ConsoleResponse = {
  status: 200 | 400 | 404;
  statusText: string;
  /** Normalized path; empty when the entry was invalid. */
  path: string;
  /** Anchor of the section of the home that the route points to. */
  section?: string;
  lines: Token[][];
};

type RouteKey = 'profile' | 'stack' | 'projects' | 'experience' | 'contact';
type Route = { path: string; section?: string };

const PATHS: Record<Locale, Record<RouteKey, string>> = {
  es: { profile: '/perfil', stack: '/stack', projects: '/proyectos', experience: '/experiencia', contact: '/contacto' },
  en: { profile: '/profile', stack: '/stack', projects: '/projects', experience: '/experience', contact: '/contact' },
};

const KEYS = {
  es: {
    name: 'nombre', role: 'rol', location: 'ubicacion', stack: 'stack', available: 'disponible',
    status: 'estado', company: 'empresa', period: 'periodo', email: 'correo', path: 'ruta', tryThese: 'prueba',
    detail: 'detalle', badRequest: 'Usa hasta 40 caracteres: letras, números, /, - y _',
  },
  en: {
    name: 'name', role: 'role', location: 'location', stack: 'stack', available: 'available',
    status: 'status', company: 'company', period: 'period', email: 'email', path: 'path', tryThese: 'try',
    detail: 'detail', badRequest: 'Use up to 40 characters: letters, digits, /, - and _',
  },
} as const;

const ROUTE_ORDER: RouteKey[] = ['profile', 'stack', 'projects', 'experience', 'contact'];

const SECTION_OF: Partial<Record<RouteKey, keyof (typeof SECTION_ANCHORS)['es']>> = {
  profile: 'about',
  stack: 'techStack',
  projects: 'projects',
  experience: 'experience',
};

/** The routes of the console in a language, in the order of its tabs. */
export function routesOf(locale: Locale): Route[] {
  return ROUTE_ORDER.map((key) => {
    const section = SECTION_OF[key];
    return section ? { path: PATHS[locale][key], section: SECTION_ANCHORS[locale][section] } : { path: PATHS[locale][key] };
  });
}

/** Validates and normalizes a typed route: trimmed, lowercased, with a leading `/`. */
export function normalizePath(raw: string): { ok: true; path: string } | { ok: false } {
  const trimmed = raw.trim().toLowerCase();
  const path = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  if (path.length > MAX_PATH_LENGTH || !VALID_PATH.test(path)) return { ok: false };
  return { ok: true, path };
}

type Json = string | number | boolean | Json[] | { [key: string]: Json };

/** Pretty prints a value like `JSON.stringify(value, null, 2)`, with lists of plain values on one line, split into colored tokens. */
function tokenize(value: Json): Token[][] {
  const lines: Token[][] = [];
  const punct = (text: string): Token => ({ text, kind: 'punct' });
  const scalar = (item: Json): Token =>
    typeof item === 'string' ? { text: JSON.stringify(item), kind: 'string' } : { text: String(item), kind: 'literal' };

  const walk = (item: Json, indent: string, prefix: Token[], suffix: string) => {
    if (Array.isArray(item) || typeof item === 'object') {
      const entries: [string | null, Json][] = Array.isArray(item)
        ? item.map((child) => [null, child])
        : Object.entries(item);
      const [open, close] = Array.isArray(item) ? ['[', ']'] : ['{', '}'];
      if (entries.length === 0) {
        lines.push([...prefix, punct(`${open}${close}${suffix}`)]);
        return;
      }
      // A list of plain values fits on one line, as in the reference: ["TypeScript", "Node.js"].
      if (Array.isArray(item) && item.every((child) => typeof child !== 'object')) {
        const values = item.flatMap((child, index) => (index === 0 ? [scalar(child)] : [punct(', '), scalar(child)]));
        lines.push([...prefix, punct('['), ...values, punct(`]${suffix}`)]);
        return;
      }
      lines.push([...prefix, punct(open)]);
      entries.forEach(([key, child], index) => {
        const inner = `${indent}  `;
        const head: Token[] = [punct(inner)];
        if (key !== null) head.push({ text: JSON.stringify(key), kind: 'key' }, punct(': '));
        walk(child, inner, head, index < entries.length - 1 ? ',' : '');
      });
      lines.push([punct(`${indent}${close}${suffix}`)]);
      return;
    }
    lines.push([...prefix, scalar(item), ...(suffix ? [punct(suffix)] : [])]);
  };

  walk(value, '', [], '');
  return lines;
}

/** Plain text of a response, as shown in the console. */
export function textOf(response: ConsoleResponse): string {
  return response.lines.map((line) => line.map(({ text }) => text).join('')).join('\n');
}

function bodyOf(key: RouteKey, data: ConsoleData, locale: Locale): Json {
  const k = KEYS[locale];
  switch (key) {
    case 'profile':
      return {
        [k.name]: data.profile.name,
        [k.role]: data.profile.role,
        [k.location]: data.profile.location,
        [k.stack]: data.profile.stack,
        [k.available]: true,
      };
    case 'stack':
      return Object.fromEntries(data.skills.map(({ category, count }) => [category, count]));
    case 'projects':
      return data.projects.map(({ name, status }) => ({ [k.name]: name, [k.status]: status }));
    case 'experience':
      return data.experience.map(({ company, period }) => ({ [k.company]: company, [k.period]: period }));
    case 'contact':
      return { [k.email]: data.profile.email, github: data.profile.github, linkedin: data.profile.linkedin };
  }
}

/** Answers a typed route: 200 with content, 404 with the list of routes, or 400 if invalid. */
export function respond(raw: string, data: ConsoleData, locale: Locale): ConsoleResponse {
  const k = KEYS[locale];
  const normalized = normalizePath(raw);
  if (!normalized.ok) {
    return {
      status: 400,
      statusText: '400 Bad Request',
      path: '',
      lines: tokenize({ error: 'Bad Request', [k.detail]: k.badRequest }),
    };
  }

  const { path } = normalized;
  const key = ROUTE_ORDER.find((candidate) => PATHS[locale][candidate] === path);
  if (!key) {
    return {
      status: 404,
      statusText: '404 Not Found',
      path,
      lines: tokenize({ error: 'Not Found', [k.path]: path, [k.tryThese]: routesOf(locale).map((route) => route.path) }),
    };
  }

  const section = routesOf(locale).find((route) => route.path === path)?.section;
  return {
    status: 200,
    statusText: '200 OK',
    path,
    ...(section ? { section } : {}),
    lines: tokenize(bodyOf(key, data, locale)),
  };
}
