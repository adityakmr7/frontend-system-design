import React, { memo } from 'react';
import type { Suggestion } from '../../models/suggestion';
import { highlightMatch } from '../../utils/highlightMatch';

interface SuggestionItemProps {
  suggestion: Suggestion;
  query: string;
  isHighlighted: boolean;
  onSelect: (suggestion: Suggestion) => void;
  onMouseEnter: () => void;
}

/**
 * SuggestionItem
 *
 * Responsibilities:
 * - Rendering individual suggestion
 * - Mouse interactions
 * - Highlight rendering (matched text)
 * - Accessibility option roles
 */
const SuggestionItem: React.FC<SuggestionItemProps> = memo(
  ({ suggestion, query, isHighlighted, onSelect, onMouseEnter }) => {
    return (
      <li
        id={`autocomplete-option-${suggestion.id}`}
        role="option"
        aria-selected={isHighlighted}
        className="autocomplete-option"
        onMouseDown={(e) => {
          e.preventDefault();
          onSelect(suggestion);
        }}
        onMouseEnter={onMouseEnter}
      >
        {highlightMatch(suggestion.label, query)}
        {suggestion.subtitle && (
          <span className="autocomplete-option-subtitle">{suggestion.subtitle}</span>
        )}
      </li>
    );
  }
);

SuggestionItem.displayName = 'SuggestionItem';

export default SuggestionItem;
