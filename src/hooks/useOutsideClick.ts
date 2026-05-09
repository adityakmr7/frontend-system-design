import { useEffect } from 'react';
import type React from 'react';

/**
 * useOutsideClick
 *
 * Calls `handler` when a click occurs outside the element
 * referenced by `ref`.
 */
export function useOutsideClick(
  ref: React.RefObject<HTMLElement> | undefined,
  handler: () => void
) {
  useEffect(() => {
    const listener = (event: MouseEvent | TouchEvent) => {
      if (!ref?.current) return;
      if (ref.current.contains(event.target as Node)) return;
      handler();
    };

    document.addEventListener('mousedown', listener);
    document.addEventListener('touchstart', listener);

    return () => {
      document.removeEventListener('mousedown', listener);
      document.removeEventListener('touchstart', listener);
    };
  }, [ref, handler]);
}
