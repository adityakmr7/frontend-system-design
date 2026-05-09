/**
 * fuzzySearch
 *
 * Performs a fuzzy match between a query and a target string.
 * Each character in the query must appear in order in the target.
 *
 * Future: replace with Levenshtein distance or a ranked engine.
 *
 * @returns true if target fuzzy-matches query
 */
export function fuzzySearch(query: string, target: string): boolean {
  const q = query.toLowerCase();
  const t = target.toLowerCase();

  let qi = 0;
  for (let i = 0; i < t.length && qi < q.length; i++) {
    if (t[i] === q[qi]) qi++;
  }

  return qi === q.length;
}
