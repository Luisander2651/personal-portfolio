import { describe, expect, it } from 'vitest';
import { statusLabel } from '../../src/lib/status';

describe('statusLabel', () => {
  it.each([
    ['completed', 'Finalizado'],
    ['in-progress', 'En curso'],
    ['in-production', 'En producción'],
    ['degree-pending', 'Título en trámite'],
  ] as const)('labels %s as "%s"', (status, label) => {
    expect(statusLabel(status)).toBe(label);
  });

  it.each([
    ['completed', 'Completed'],
    ['in-progress', 'In progress'],
    ['in-production', 'In production'],
    ['degree-pending', 'Degree pending'],
  ] as const)('labels %s as "%s" in English', (status, label) => {
    expect(statusLabel(status, 'en')).toBe(label);
  });
});
