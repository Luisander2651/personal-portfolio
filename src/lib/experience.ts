type OrderedEntry = { data: { order: number } };

/** Returns a new list of experience entries sorted by ascending `order`. */
export function sortExperience<T extends OrderedEntry>(entries: readonly T[]): T[] {
  const seen = new Set<number>();
  for (const { data } of entries) {
    if (seen.has(data.order)) {
      throw new Error(`Duplicated experience order ${data.order}`);
    }
    seen.add(data.order);
  }

  return [...entries].sort((a, b) => a.data.order - b.data.order);
}
