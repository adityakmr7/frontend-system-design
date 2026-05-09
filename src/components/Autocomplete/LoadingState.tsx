import React from 'react';
import SkeletonItem from './SkeletonItem';

const SKELETON_COUNT = 5;

// Varying widths give a natural, staggered look
const SKELETON_WIDTHS = ['72%', '55%', '80%', '60%', '68%'];

/**
 * LoadingState
 *
 * Displays skeleton placeholder rows while autocomplete results load.
 * Skeleton loaders are preferred over spinners (HLD alignment) because they
 * communicate the expected content structure, improving perceived performance.
 */
const LoadingState: React.FC = () => {
  return (
    <ul
      role="status"
      aria-live="polite"
      aria-label="Loading suggestions"
      aria-busy="true"
      style={{ listStyle: 'none', margin: 0, padding: 0 }}
    >
      {Array.from({ length: SKELETON_COUNT }, (_, i) => (
        <SkeletonItem
          key={i}
          labelWidth={SKELETON_WIDTHS[i % SKELETON_WIDTHS.length]}
          showSubtitle={i % 2 === 0}
        />
      ))}
    </ul>
  );
};

export default LoadingState;

