export const MAX_TAG_LENGTH = 30;

export function normalizeTag(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, "-").slice(0, MAX_TAG_LENGTH);
}

export function normalizeTags(raws: Iterable<string>): string[] {
  const tags = new Set<string>();
  for (const raw of raws) {
    const tag = normalizeTag(raw);
    if (tag) tags.add(tag);
  }
  return [...tags];
}
