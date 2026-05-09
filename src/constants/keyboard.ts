/**
 * Keyboard key constants used across the autocomplete system.
 */
export const KEYS = {
  ARROW_DOWN: 'ArrowDown',
  ARROW_UP: 'ArrowUp',
  ENTER: 'Enter',
  ESCAPE: 'Escape',
  TAB: 'Tab',
} as const;

export type KeyName = (typeof KEYS)[keyof typeof KEYS];
