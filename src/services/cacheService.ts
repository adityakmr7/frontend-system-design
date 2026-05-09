import type { CacheEntry } from '../models/cache';
import { MAX_CACHE_SIZE, CACHE_TTL_MS } from '../constants/config';

/**
 * cacheService
 *
 * Module-level (singleton) LRU cache with TTL expiration.
 * For per-component isolation, prefer the `useCache` hook instead.
 *
 * Eviction strategy:
 * - LRU (Map insertion order used as recency)
 * - TTL-based expiration
 * - Max cache size threshold
 */
const cache = new Map<string, CacheEntry<unknown>>();

export function cacheGet<T>(key: string): T | null {
  const entry = cache.get(key) as CacheEntry<T> | undefined;
  if (!entry) return null;

  if (Date.now() - entry.timestamp > entry.ttl) {
    cache.delete(key);
    return null;
  }

  // LRU refresh
  cache.delete(key);
  cache.set(key, entry);

  return entry.results;
}

export function cacheSet<T>(key: string, results: T): void {
  if (cache.size >= MAX_CACHE_SIZE) {
    const lruKey = cache.keys().next().value;
    if (lruKey !== undefined) cache.delete(lruKey);
  }

  cache.set(key, {
    query: key,
    results,
    timestamp: Date.now(),
    ttl: CACHE_TTL_MS,
  });
}

export function cacheClear(): void {
  cache.clear();
}
