import React from 'react';

/**
 * highlightMatch
 *
 * Wraps the matched portion of `text` with a <mark> element
 * for visual highlighting in the suggestions list.
 *
 * @param text  Full suggestion label
 * @param query Current search query
 * @returns     React element with matched text highlighted
 */
export function highlightMatch(text: string, query: string): React.ReactNode {
  if (!query) return text;

  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index === -1) return text;

  const before = text.slice(0, index);
  const match = text.slice(index, index + query.length);
  const after = text.slice(index + query.length);

  return (
    <>
      {before}
      <mark>{match}</mark>
      {after}
    </>
  );
}
