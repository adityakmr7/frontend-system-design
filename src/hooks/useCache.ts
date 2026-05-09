import { useRef, useCallback } from 'react';
import type { CacheEntry } from '../models/cache';
import { MAX_CACHE_SIZE, CACHE_TTL_MS } from '../constants/config';

/**
 * useCache
 *
 * In-memory LRU cache for autocomplete query results.
 *
 * Responsibilities:
 * - Query-result mapping
 * - Cache lookup
 * - Cache writes
 * - Cache expiration (TTL)
 * - LRU cleanup (max size eviction)
 */
export function useCache<T>() {
  const cacheRef = useRef<Map<string, CacheEntry<T>>>(new Map());

  const get = useCallback((key: string): T | null => {
    const entry = cacheRef.current.get(key);
    if (!entry) return null;

    const isExpired = Date.now() - entry.timestamp > entry.ttl;
    if (isExpired) {
      cacheRef.current.delete(key);
      return null;
    }

    // LRU: re-insert to mark as recently used
    cacheRef.current.delete(key);
    cacheRef.current.set(key, entry);

    return entry.results;
  }, []);

  const set = useCallback((key: string, results: T) => {
    // Evict LRU entry if over size limit
    if (cacheRef.current.size >= MAX_CACHE_SIZE) {
      const lruKey = cacheRef.current.keys().next().value;
      if (lruKey !== undefined) {
        cacheRef.current.delete(lruKey);
      }
    }

    cacheRef.current.set(key, {
      query: key,
      results,
      timestamp: Date.now(),
      ttl: CACHE_TTL_MS,
    });
  }, []);

  const clear = useCallback(() => {
    cacheRef.current.clear();
  }, []);

  return { get, set, clear };
}
