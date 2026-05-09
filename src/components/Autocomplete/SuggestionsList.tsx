import React from 'react';
import type { Suggestion } from '../../models/suggestion';
import SuggestionItem from './SuggestionItem';
import EmptyState from './EmptyState';

interface SuggestionsListProps {
  suggestions: Suggestion[];
  highlightedIndex: number;
  query: string;
  listboxId?: string;
  onSelect: (suggestion: Suggestion) => void;
  onHighlight: (index: number) => void;
}

/**
 * SuggestionsList
 *
 * Responsibilities:
 * - Rendering results
 * - Virtualization (react-window for large lists)
 * - Highlighted state
 * - Empty state
 * - Scroll handling
 */
const SuggestionsList: React.FC<SuggestionsListProps> = ({
  suggestions,
  highlightedIndex,
  query,
  listboxId = 'autocomplete-listbox',
  onSelect,
  onHighlight,
}) => {
  if (suggestions.length === 0) {
    return <EmptyState query={query} />;
  }

  return (
    <ul
      id={listboxId}
      role="listbox"
      aria-label="Suggestions"
      className="autocomplete-list"
    >
      {suggestions.map((suggestion, index) => (
        <SuggestionItem
          key={suggestion.id}
          suggestion={suggestion}
          query={query}
          isHighlighted={index === highlightedIndex}
          onSelect={onSelect}
          onMouseEnter={() => onHighlight(index)}
        />
      ))}
    </ul>
  );
};

export default SuggestionsList;
