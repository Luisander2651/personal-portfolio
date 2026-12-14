import { describe, expect, it } from 'vitest';
import { sortExperience } from '../../src/lib/experience';

const entry = (id: string, order: number) => ({ id, data: { order } });

describe('sortExperience', () => {
  it('sorts the entries by ascending order', () => {
    const unsorted = [entry('c', 3), entry('a', 1), entry('b', 2)];

    expect(sortExperience(unsorted).map(({ id }) => id)).toEqual(['a', 'b', 'c']);
  });

  it('does not mutate the original list', () => {
    const unsorted = [entry('b', 2), entry('a', 1)];
    const snapshot = structuredClone(unsorted);

    sortExperience(unsorted);

    expect(unsorted).toEqual(snapshot);
  });

  it('throws when two entries share the same order', () => {
    expect(() => sortExperience([entry('a', 1), entry('b', 1)])).toThrow(/order 1/);
  });
});
