import React, { memo } from 'react';

interface SkeletonItemProps {
  /** Width of the main label placeholder as a percentage (default 70%) */
  labelWidth?: string;
  /** Whether to show a subtitle placeholder row */
  showSubtitle?: boolean;
}

/**
 * SkeletonItem
 *
 * A single skeleton loading row for the suggestions list.
 * Preferred over a spinner (HLD alignment) — gives users a sense of
 * the content structure while results are loading.
 */
const SkeletonItem: React.FC<SkeletonItemProps> = memo(
  ({ labelWidth = '70%', showSubtitle = false }) => {
    return (
      <li aria-hidden="true" className="autocomplete-skeleton-row">
        <div
          className="autocomplete-skeleton-bar"
          style={{ width: labelWidth }}
        />
        {showSubtitle && (
          <div
            className="autocomplete-skeleton-bar sub"
            style={{ width: '45%' }}
          />
        )}
      </li>
    );
  }
);

SkeletonItem.displayName = 'SkeletonItem';

export default SkeletonItem;
