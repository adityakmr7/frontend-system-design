import type { Suggestion } from '../models/suggestion';
import { normalize } from '../utils/normalize';
import { API_BASE_URL } from '../constants/config';

interface SearchResponse {
  query: string;
  results: Suggestion[];
  total: number;
  nextCursor?: string;
}

/**
 * isSuggestion
 *
 * Runtime payload validator — guards against malformed API responses
 * (null fields, missing id/label, wrong types).
 */
function isSuggestion(item: unknown): item is Suggestion {
  if (!item || typeof item !== 'object') return false;
  const s = item as Record<string, unknown>;
  return typeof s['id'] === 'string' && typeof s['label'] === 'string';
}

/**
 * isValidResponse
 *
 * Guards against invalid top-level API response shapes.
 */
function isValidResponse(data: unknown): data is SearchResponse {
  if (!data || typeof data !== 'object') return false;
  const d = data as Record<string, unknown>;
  return (
    typeof d['query'] === 'string' &&
    Array.isArray(d['results'])
  );
}

/**
 * searchService
 *
 * Fetches autocomplete suggestions from the search API.
 *
 * API Contract:
 *   GET /search?q=<query>
 *
 * Response:
 *   { query, results, total, nextCursor }
 *
 * @param signal  AbortSignal from requestManager — cancels stale requests
 */
export async function fetchSuggestions(
  query: string,
  signal?: AbortSignal
): Promise<{ results: Suggestion[]; nextCursor: string | null }> {
  const normalized = normalize(query);
  const url = `${API_BASE_URL}/search?q=${encodeURIComponent(normalized)}`;

  let response: Response;

  try {
    response = await fetch(url, { signal });
  } catch (err) {
    if ((err as Error).name === 'AbortError') {
      // Request was intentionally cancelled — not an error
      return { results: [], nextCursor: null };
    }
    throw new Error('Network request failed. Please check your connection.');
  }

  if (!response.ok) {
    if (response.status >= 500) {
      throw new Error(`Server error (${response.status}). Please try again later.`);
    }
    throw new Error(`Search API error: ${response.status} ${response.statusText}`);
  }

  let data: unknown;
  try {
    data = await response.json();
  } catch {
    throw new Error('Invalid response from server.');
  }

  // Payload validation
  if (!isValidResponse(data)) {
    throw new Error('Unexpected API response shape.');
  }

  // Guard: ensure the response matches the requested query (race condition safety)
  if (data.query !== normalized) {
    return { results: [], nextCursor: null };
  }

  // Filter out any malformed suggestion items
  const results = data.results.filter(isSuggestion);
  const nextCursor = data.nextCursor ?? null;

  return { results, nextCursor };
}

