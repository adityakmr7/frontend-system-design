/**
 * Global configuration constants for the Autocomplete system.
 */

/** Base URL for the search API. Override via environment variable. */
export const API_BASE_URL: string =
  import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000';

/** Minimum number of characters before triggering a search. */
export const MIN_QUERY_LENGTH = 2;

/** Default debounce delay in milliseconds. */
export const DEBOUNCE_DELAY_MS = 300;

/** Maximum number of entries to keep in the cache. */
export const MAX_CACHE_SIZE = 100;

/** Cache time-to-live in milliseconds (5 minutes). */
export const CACHE_TTL_MS = 5 * 60 * 1000;

/** Maximum number of suggestions to display at once. */
export const MAX_SUGGESTIONS = 10;
