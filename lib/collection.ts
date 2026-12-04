const STORAGE_KEY = 'orrery:collection';
const MAX_STORED_LENGTH = 1024;

/** localStorage is untrusted input, including across older app versions. */
export function parseCollection(
  raw: string | null,
  allowedIds: readonly string[],
): string[] {
  if (!raw || raw.length > MAX_STORED_LENGTH) return [];
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return [
      ...new Set(
        value.filter(
          (id): id is string =>
            typeof id === 'string' && allowedIds.includes(id),
        ),
      ),
    ];
  } catch {
    return [];
  }
}

export { STORAGE_KEY };
