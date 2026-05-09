import type { Suggestion } from './suggestion';

/**
 * AutocompleteState
 *
 * Central controller state shape.
 *
 * Fields:
 * - query            Current input value
 * - loading          True while a fetch is in flight
 * - error            Error message string, or null
 * - isOpen           Whether the suggestions popup is visible
 * - isOffline        True when the browser has no network connection
 * - highlightedIndex Index of the keyboard-focused suggestion (-1 = none)
 * - results          Current list of suggestions to display
 * - nextCursor       Pagination cursor returned by the last API response
 */
export interface AutocompleteState {
  query: string;
  loading: boolean;
  error: string | null;
  isOpen: boolean;
  isOffline: boolean;
  highlightedIndex: number;
  results: Suggestion[];
  nextCursor: string | null;
}

/**
 * AutocompleteProps
 *
 * Public API for the Autocomplete component.
 */
export interface AutocompleteProps {
  placeholder?: string;
  minChars?: number;
  debounceMs?: number;
  maxResults?: number;
  onSelect?: (suggestion: Suggestion) => void;
}
