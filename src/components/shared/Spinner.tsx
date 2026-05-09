import React from 'react';

/**
 * Spinner
 *
 * Generic loading spinner used by LoadingState and other components.
 */
const Spinner: React.FC<{ size?: number; label?: string }> = ({
  size = 20,
  label = 'Loading',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-label={label}
      aria-hidden="false"
      role="img"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="31.4"
        strokeDashoffset="10"
      >
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 12 12"
          to="360 12 12"
          dur="0.8s"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  );
};

export default Spinner;
