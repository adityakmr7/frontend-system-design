import React from 'react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  placeholder?: string;
  disabled?: boolean;
  inputId?: string;
  listboxId?: string;
  activeDescendant?: string;
  isExpanded?: boolean;
}

/**
 * SearchInput
 *
 * Responsibilities:
 * - User typing
 * - Keyboard handling
 * - Focus management
 * - Accessibility roles (combobox)
 * - Input events
 */
const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChange,
  onKeyDown,
  onFocus,
  onBlur,
  placeholder = 'Search…',
  disabled = false,
  inputId = 'autocomplete-input',
  listboxId = 'autocomplete-listbox',
  activeDescendant,
  isExpanded = false,
}) => {
  return (
    <input
      id={inputId}
      className="autocomplete-input"
      type="text"
      role="combobox"
      autoComplete="off"
      autoCorrect="off"
      autoCapitalize="off"
      spellCheck={false}
      aria-autocomplete="list"
      aria-expanded={isExpanded}
      aria-controls={listboxId}
      aria-activedescendant={activeDescendant}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={onKeyDown}
      onFocus={onFocus}
      onBlur={onBlur}
      placeholder={placeholder}
      disabled={disabled}
    />
  );
};

export default SearchInput;
