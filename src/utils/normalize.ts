/**
 * normalize
 *
 * Normalizes a search query for consistent cache keys and API calls.
 * - Trims whitespace
 * - Lowercases
 * - Collapses internal whitespace
 */
export function normalize(query: string): string {
  return query.trim().toLowerCase().replace(/\s+/g, ' ');
}
