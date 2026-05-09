import React from 'react';

interface EmptyStateProps {
  query: string;
}

/**
 * EmptyState
 *
 * Displayed when the search returns no results.
 */
const EmptyState: React.FC<EmptyStateProps> = ({ query }) => {
  return (
    <div role="status" aria-live="polite" className="autocomplete-state">
      <span className="autocomplete-state-icon" aria-hidden="true">🔍</span>
      <span className="autocomplete-state-message">No results for "{query}"</span>
    </div>
  );
};

export default EmptyState;
