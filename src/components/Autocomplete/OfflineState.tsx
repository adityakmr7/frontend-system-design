import React from 'react';

/**
 * OfflineState
 *
 * First-class offline UX state (aligned with HLD).
 * Displayed when `navigator.onLine === false` or the `offline` event fires.
 *
 * Responsibilities:
 * - Inform the user they are offline
 * - Suggest retrying once connection is restored
 * - No spinner — a network call would fail anyway
 */
const OfflineState: React.FC = () => {
  return (
    <div
      role="status"
      aria-live="assertive"
      aria-label="No internet connection"
      className="autocomplete-state"
    >
      <span className="autocomplete-state-icon" aria-hidden="true">📡</span>
      <span className="autocomplete-state-message">
        You're offline. Check your connection and try again.
      </span>
    </div>
  );
};

export default OfflineState;
