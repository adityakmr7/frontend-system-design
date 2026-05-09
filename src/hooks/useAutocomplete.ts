import { useState, useCallback, useRef, useEffect } from 'react';
import type React from 'react';
import type { Suggestion } from '../models/suggestion';
import type { AutocompleteState } from '../models/autocomplete';
import { useDebounce } from './useDebounce';
import { useCache } from './useCache';
import { useKeyboardNavigation } from './useKeyboardNavigation';
import { useOutsideClick } from './useOutsideClick';
import { fetchSuggestions } from '../services/searchService';
import { createRequestManager } from '../utils/requestManager';
import {
  trackSearchStarted,
  trackSearchCompleted,
  trackSearchAbandoned,
  trackSearchError,
  trackSuggestionSelected,
} from '../services/analyticsService';
import { MIN_QUERY_LENGTH } from '../constants/config';

/**
 * useAutocomplete
 *
 * Central controller hook.
 *
 * Responsibilities:
 * - Query state
 * - Request lifecycle with AbortController (cancel stale requests)
 * - Debouncing
 * - Cache lookup
 * - Race condition handling
 * - Offline detection
 * - Pagination (nextCursor)
 * - Analytics tracking
 * - Result synchronisation
 */
export function useAutocomplete(containerRef?: React.RefObject<HTMLElement>) {
  const [state, setState] = useState<AutocompleteState>({
    query: '',
    loading: false,
    error: null,
    isOpen: false,
    isOffline: !navigator.onLine,
    highlightedIndex: -1,
    results: [],
    nextCursor: null,
  });

  // AbortController manager — cancels in-flight requests on each new search
  const requestManager = useRef(createRequestManager());

  // Tracks the timestamp when a search started (for latency analytics)
  const searchStartTimeRef = useRef<number>(0);

  const { get: cacheGet, set: cacheSet } = useCache<{
    results: Suggestion[];
    nextCursor: string | null;
  }>();

  const debouncedQuery = useDebounce(state.query, 300);

  // ── Offline detection ──────────────────────────────────────────────────────
  useEffect(() => {
    const goOnline = () =>
      setState((prev) => ({ ...prev, isOffline: false, error: null }));
    const goOffline = () =>
      setState((prev) => ({ ...prev, isOffline: true, isOpen: false }));

    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);

    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  // ── Outside click — close dropdown ────────────────────────────────────────
  useOutsideClick(containerRef, () => {
    if (state.isOpen && state.results.length > 0) {
      trackSearchAbandoned(state.query, state.results.length);
    }
    setState((prev) => ({ ...prev, isOpen: false }));
  });

  // ── Search ─────────────────────────────────────────────────────────────────
  const search = useCallback(
    async (query: string) => {
      if (query.length < MIN_QUERY_LENGTH) {
        requestManager.current.cancel();
        setState((prev) => ({ ...prev, results: [], isOpen: false, nextCursor: null }));
        return;
      }

      // Bail out early if offline
      if (!navigator.onLine) {
        setState((prev) => ({ ...prev, isOffline: true }));
        return;
      }

      // Cache hit — instant render, no network call
      const cached = cacheGet(query);
      if (cached) {
        setState((prev) => ({
          ...prev,
          results: cached.results,
          nextCursor: cached.nextCursor,
          isOpen: true,
          loading: false,
        }));
        return;
      }

      // Cancel any in-flight request and get a new AbortSignal
      const signal = requestManager.current.next();

      searchStartTimeRef.current = Date.now();
      trackSearchStarted(query);

      setState((prev) => ({ ...prev, loading: true, error: null }));

      try {
        const { results, nextCursor } = await fetchSuggestions(query, signal);

        const latencyMs = Date.now() - searchStartTimeRef.current;

        // Race condition guard — only update state if the query is still current
        setState((prev) => {
          if (prev.query !== query) return prev;

          cacheSet(query, { results, nextCursor });
          trackSearchCompleted(query, results.length, latencyMs);

          return {
            ...prev,
            results,
            nextCursor,
            loading: false,
            isOpen: true,
          };
        });
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Unknown error';

        trackSearchError(query, message);

        setState((prev) => ({
          ...prev,
          loading: false,
          error: message,
        }));
      }
    },
    [cacheGet, cacheSet]
  );

  // ── Setters ────────────────────────────────────────────────────────────────
  const setQuery = useCallback((query: string) => {
    setState((prev) => ({ ...prev, query, highlightedIndex: -1 }));
  }, []);

  const selectSuggestion = useCallback(
    (suggestion: Suggestion) => {
      trackSuggestionSelected(
        state.query,
        suggestion.label,
        suggestion.rank ?? state.results.indexOf(suggestion)
      );

      setState((prev) => ({
        ...prev,
        query: suggestion.label,
        isOpen: false,
        results: [],
        nextCursor: null,
      }));
    },
    [state.query, state.results]
  );

  // ── Keyboard navigation ────────────────────────────────────────────────────
  const { handleKeyDown } = useKeyboardNavigation({
    totalItems: state.results.length,
    highlightedIndex: state.highlightedIndex,
    onHighlight: (index) =>
      setState((prev) => ({ ...prev, highlightedIndex: index })),
    onSelect: () => {
      if (
        state.highlightedIndex >= 0 &&
        state.results[state.highlightedIndex]
      ) {
        selectSuggestion(state.results[state.highlightedIndex]);
      }
    },
    onClose: () => setState((prev) => ({ ...prev, isOpen: false })),
  });

  return {
    state,
    setQuery,
    search,
    debouncedQuery,
    selectSuggestion,
    handleKeyDown,
  };
}

