/**
 * Cache model
 *
 * Represents a single entry in the query-result cache.
 *
 * Fields:
 * - query      The search query string used as the cache key
 * - results    The cached payload (generic)
 * - timestamp  Unix ms when the entry was written
 * - ttl        Time-to-live in ms
 */
export interface CacheEntry<T> {
  query: string;
  results: T;
  timestamp: number;
  ttl: number;
}
