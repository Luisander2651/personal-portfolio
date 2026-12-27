import { describe, expect, it } from 'vitest';
import {
  type ConsoleData,
  MAX_PATH_LENGTH,
  normalizePath,
  respond,
  routesOf,
  textOf,
} from '../../src/lib/api-console';

/* Mock API of the hero console (docs/specs/019-hero.md, CA-5 and CA-6). */

const data: ConsoleData = {
  profile: {
    name: 'Ada Lovelace',
    role: 'Ingeniera',
    location: 'Londres',
    stack: ['TypeScript', 'Node.js'],
    email: 'ada@example.com',
    github: 'https://github.com/ada',
    linkedin: 'https://www.linkedin.com/in/ada',
  },
  skills: [
    { category: 'Lenguajes', count: 7 },
    { category: 'Backend', count: 14 },
  ],
  projects: [
    { name: 'Motor analítico', status: 'Finalizado' },
    { name: 'Notas', status: 'En curso' },
  ],
  experience: [{ company: 'Babbage & Co', period: '1842 – 1843' }],
};

describe('routesOf', () => {
  it('lists the five routes of each language, with the anchor of their section', () => {
    expect(routesOf('es')).toEqual([
      { path: '/perfil', section: 'sobre-mi' },
      { path: '/stack', section: 'tecnologias' },
      { path: '/proyectos', section: 'proyectos' },
      { path: '/experiencia', section: 'experiencia' },
      { path: '/contacto' },
    ]);
    expect(routesOf('en').map(({ path }) => path)).toEqual(['/profile', '/stack', '/projects', '/experience', '/contact']);
  });
});

describe('normalizePath', () => {
  it.each([
    ['/perfil', '/perfil'],
    ['  /Perfil  ', '/perfil'],
    ['perfil', '/perfil'],
    ['', '/'],
    ['/a_b-1/c', '/a_b-1/c'],
  ])('turns %j into %j', (raw, path) => {
    expect(normalizePath(raw)).toEqual({ ok: true, path });
  });

  it.each(['<img src=x onerror=alert(1)>', '/perfil?x=1', '/perfil#top', '/ruta con espacios', '/ñandú', '"/perfil"'])(
    'rejects %j',
    (raw) => {
      expect(normalizePath(raw)).toEqual({ ok: false });
    },
  );

  it(`accepts up to ${MAX_PATH_LENGTH} characters and rejects one more`, () => {
    expect(MAX_PATH_LENGTH).toBe(40);
    expect(normalizePath(`/${'a'.repeat(39)}`).ok).toBe(true);
    expect(normalizePath(`/${'a'.repeat(40)}`).ok).toBe(false);
  });
});

describe('respond', () => {
  it('answers /perfil with the profile, its stack and the availability', () => {
    const response = respond('/perfil', data, 'es');

    expect(response).toMatchObject({ status: 200, statusText: '200 OK', path: '/perfil', section: 'sobre-mi' });
    expect(JSON.parse(textOf(response))).toEqual({
      nombre: 'Ada Lovelace',
      rol: 'Ingeniera',
      ubicacion: 'Londres',
      stack: ['TypeScript', 'Node.js'],
      disponible: true,
    });
  });

  it('answers in English with English keys', () => {
    expect(JSON.parse(textOf(respond('/profile', data, 'en')))).toEqual({
      name: 'Ada Lovelace',
      role: 'Ingeniera',
      location: 'Londres',
      stack: ['TypeScript', 'Node.js'],
      available: true,
    });
  });

  it('answers /stack with the number of technologies of each category', () => {
    expect(JSON.parse(textOf(respond('/stack', data, 'es')))).toEqual({ Lenguajes: 7, Backend: 14 });
  });

  it('answers /proyectos with the name and status of each project', () => {
    expect(JSON.parse(textOf(respond('/proyectos', data, 'es')))).toEqual([
      { nombre: 'Motor analítico', estado: 'Finalizado' },
      { nombre: 'Notas', estado: 'En curso' },
    ]);
  });

  it('answers /experiencia with the company and period of each role', () => {
    expect(JSON.parse(textOf(respond('/experiencia', data, 'es')))).toEqual([
      { empresa: 'Babbage & Co', periodo: '1842 – 1843' },
    ]);
  });

  it('answers /contacto with the email and the links, without a section', () => {
    const response = respond('/contacto', data, 'es');

    expect(response.section).toBeUndefined();
    expect(JSON.parse(textOf(response))).toEqual({
      correo: 'ada@example.com',
      github: 'https://github.com/ada',
      linkedin: 'https://www.linkedin.com/in/ada',
    });
  });

  it('answers a valid unknown route with 404 and the list of routes', () => {
    const response = respond('/nada', data, 'es');

    expect(response).toMatchObject({ status: 404, statusText: '404 Not Found', path: '/nada' });
    expect(response.section).toBeUndefined();
    expect(JSON.parse(textOf(response))).toEqual({
      error: 'Not Found',
      ruta: '/nada',
      prueba: ['/perfil', '/stack', '/proyectos', '/experiencia', '/contacto'],
    });
  });

  it('answers an invalid entry with 400, without repeating it', () => {
    const raw = '<script>alert(1)</script>';
    const response = respond(raw, data, 'es');

    expect(response).toMatchObject({ status: 400, statusText: '400 Bad Request', path: '' });
    expect(response.section).toBeUndefined();
    expect(textOf(response)).not.toContain('script');
    expect(JSON.parse(textOf(response))).toEqual({
      error: 'Bad Request',
      detalle: 'Usa hasta 40 caracteres: letras, números, /, - y _',
    });
  });

  it('marks every token with its kind for the colors of the console', () => {
    expect(textOf(respond('/perfil', data, 'es'))).toContain('"stack": ["TypeScript", "Node.js"],');
    const kinds = new Set(respond('/perfil', data, 'es').lines.flat().map(({ kind }) => kind));
    expect([...kinds].sort()).toEqual(['key', 'literal', 'punct', 'string']);
  });
});
