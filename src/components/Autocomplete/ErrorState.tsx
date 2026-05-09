import React from 'react';

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

/**
 * ErrorState
 *
 * Displayed when the autocomplete fetch fails (API error, timeout, offline).
 */
const ErrorState: React.FC<ErrorStateProps> = ({
  message = 'Something went wrong. Please try again.',
  onRetry,
}) => {
  return (
    <div role="alert" aria-live="assertive" className="autocomplete-state">
      <span className="autocomplete-state-icon" aria-hidden="true">⚠️</span>
      <span className="autocomplete-state-message">{message}</span>
      {onRetry && (
        <button type="button" onClick={onRetry} className="autocomplete-retry-btn">
          Retry
        </button>
      )}
    </div>
  );
};

export default ErrorState;
