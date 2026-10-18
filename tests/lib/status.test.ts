import { describe, expect, it } from 'vitest';
import { statusLabel } from '../../src/lib/status';

describe('statusLabel', () => {
  it.each([
    ['completed', 'Finalizado'],
    ['in-progress', 'En curso'],
  ] as const)('labels %s as "%s"', (status, label) => {
    expect(statusLabel(status)).toBe(label);
  });

  it.each([
    ['completed', 'Completed'],
    ['in-progress', 'In progress'],
  ] as const)('labels %s as "%s" in English', (status, label) => {
    expect(statusLabel(status, 'en')).toBe(label);
  });
});
