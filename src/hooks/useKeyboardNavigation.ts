import { useCallback } from 'react';
import type React from 'react';
import { KEYS } from '../constants/keyboard';

interface UseKeyboardNavigationOptions {
  totalItems: number;
  highlightedIndex: number;
  onHighlight: (index: number) => void;
  onSelect: () => void;
  onClose: () => void;
}

/**
 * useKeyboardNavigation
 *
 * Handles:
 * - Arrow Down  → next item
 * - Arrow Up    → previous item
 * - Enter       → select highlighted item
 * - Escape      → close popup
 * - Tab         → close popup and move focus
 *
 * Maintains: highlightedIndex
 */
export function useKeyboardNavigation({
  totalItems,
  highlightedIndex,
  onHighlight,
  onSelect,
  onClose,
}: UseKeyboardNavigationOptions) {
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      switch (e.key) {
        case KEYS.ARROW_DOWN:
          e.preventDefault();
          onHighlight(Math.min(highlightedIndex + 1, totalItems - 1));
          break;

        case KEYS.ARROW_UP:
          e.preventDefault();
          onHighlight(Math.max(highlightedIndex - 1, 0));
          break;

        case KEYS.ENTER:
          e.preventDefault();
          if (highlightedIndex >= 0) {
            onSelect();
          }
          break;

        case KEYS.ESCAPE:
          e.preventDefault();
          onClose();
          break;

        case KEYS.TAB:
          onClose();
          break;

        default:
          break;
      }
    },
    [totalItems, highlightedIndex, onHighlight, onSelect, onClose]
  );

  return { handleKeyDown };
}
