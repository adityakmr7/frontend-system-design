import React, { useRef, useEffect, useId } from 'react';
import type { AutocompleteProps } from '../../models/autocomplete';
import { useAutocomplete } from '../../hooks/useAutocomplete';
import SearchInput from './SearchInput';
import SuggestionsList from './SuggestionsList';
import LoadingState from './LoadingState';
import ErrorState from './ErrorState';
import EmptyState from './EmptyState';
import OfflineState from './OfflineState';

/**
 * Autocomplete
 *
 * Main orchestration component.
 *
 * Responsibilities:
 * - Connect hooks
 * - Maintain UI state
 * - Coordinate cache + network
 * - Control lifecycle
 * - Render all popup states:
 *   Idle | Loading (skeleton) | Error | Offline | Empty | Results
 */
export const Autocomplete: React.FC<AutocompleteProps> = ({
  placeholder,
  onSelect,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const inputId = `autocomplete-input-${uid}`;
  const listboxId = `autocomplete-listbox-${uid}`;

  const {
    state,
    setQuery,
    search,
    debouncedQuery,
    selectSuggestion,
    handleKeyDown,
  } = useAutocomplete(containerRef as React.RefObject<HTMLElement>);

  // Trigger search whenever the debounced query changes
  useEffect(() => {
    search(debouncedQuery);
  }, [debouncedQuery, search]);

  const handleSelect = (suggestion: Parameters<typeof selectSuggestion>[0]) => {
    selectSuggestion(suggestion);
    onSelect?.(suggestion);
  };

  const handleRetry = () => {
    search(state.query);
  };

  // Determine active option id for aria-activedescendant
  const activeDescendant =
    state.highlightedIndex >= 0 && state.results[state.highlightedIndex]
      ? `autocomplete-option-${state.results[state.highlightedIndex].id}`
      : undefined;

  // Determine what to render inside the popup
  const renderPopupContent = () => {
    if (state.isOffline) return <OfflineState />;
    if (state.loading) return <LoadingState />;
    if (state.error) return <ErrorState message={state.error} onRetry={handleRetry} />;
    if (state.isOpen && state.query.length > 0 && state.results.length === 0)
      return <EmptyState query={state.query} />;
    if (state.isOpen && state.results.length > 0)
      return (
        <SuggestionsList
          suggestions={state.results}
          highlightedIndex={state.highlightedIndex}
          query={state.query}
          listboxId={listboxId}
          onSelect={handleSelect}
          onHighlight={() => {}}
        />
      );
    return null;
  };

  const popupContent = renderPopupContent();

  return (
    <div ref={containerRef} className="autocomplete-root">
      <SearchInput
        inputId={inputId}
        listboxId={listboxId}
        value={state.query}
        onChange={setQuery}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        isExpanded={state.isOpen && popupContent !== null}
        activeDescendant={activeDescendant}
      />

      {popupContent && (
        <div role="presentation" className="autocomplete-popup">
          {popupContent}
        </div>
      )}
    </div>
  );
};

export default Autocomplete;
