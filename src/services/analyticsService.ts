/**
 * analyticsService
 *
 * Tracks user interactions with the autocomplete component.
 *
 * HLD metrics:
 * - Most searched queries
 * - Most selected suggestions (CTR)
 * - Search latency (time from keystroke to results rendered)
 * - Abandoned searches (typed but never selected)
 *
 * Swap the `dispatch` function body for your analytics provider:
 * e.g. Segment, Amplitude, Google Analytics, or a custom endpoint.
 */

export type AutocompleteEvent =
  | { type: 'SEARCH_STARTED';  query: string; timestamp: number }
  | { type: 'SEARCH_COMPLETED'; query: string; resultCount: number; latencyMs: number }
  | { type: 'SUGGESTION_SELECTED'; query: string; suggestion: string; rank: number }
  | { type: 'SEARCH_ABANDONED'; query: string; resultCount: number }
  | { type: 'SEARCH_ERROR'; query: string; error: string };

/**
 * dispatch
 *
 * Send an analytics event. Replace the console.log body with
 * your real analytics SDK call.
 */
function dispatch(event: AutocompleteEvent): void {
  if (import.meta.env.DEV) {
    console.debug('[Analytics]', event.type, event);
  }

  // Example: window.analytics?.track(event.type, event);
}

// ─── Public API ──────────────────────────────────────────────────────────────

export function trackSearchStarted(query: string): void {
  dispatch({ type: 'SEARCH_STARTED', query, timestamp: Date.now() });
}

export function trackSearchCompleted(
  query: string,
  resultCount: number,
  latencyMs: number
): void {
  dispatch({ type: 'SEARCH_COMPLETED', query, resultCount, latencyMs });
}

export function trackSuggestionSelected(
  query: string,
  suggestion: string,
  rank: number
): void {
  dispatch({ type: 'SUGGESTION_SELECTED', query, suggestion, rank });
}

export function trackSearchAbandoned(query: string, resultCount: number): void {
  dispatch({ type: 'SEARCH_ABANDONED', query, resultCount });
}

export function trackSearchError(query: string, error: string): void {
  dispatch({ type: 'SEARCH_ERROR', query, error });
}
