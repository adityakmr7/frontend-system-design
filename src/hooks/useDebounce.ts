import { useState, useEffect } from 'react';

/**
 * useDebounce
 *
 * Delays updating the returned value until after `delay` ms
 * have elapsed since the last change to `value`.
 *
 * Default debounce: 300ms
 *
 * Benefits:
 * - Reduce request frequency
 * - Improve perceived performance
 * - Prevent API flooding
 */
export function useDebounce<T>(value: T, delay = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
