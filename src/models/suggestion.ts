/**
 * Suggestion model
 *
 * Represents a single autocomplete result item.
 *
 * Fields:
 * - id         Unique identifier
 * - label      Display text (also used as the value on selection)
 * - category   Optional grouping label (e.g. "Framework", "Library")
 * - subtitle   Optional secondary line of text
 * - imageUrl   Optional icon/thumbnail URL
 * - score      Relevance score from the server (higher = more relevant)
 * - rank       Server-assigned display rank (0-indexed)
 * - metadata   Arbitrary additional payload
 */
export interface Suggestion {
  id: string;
  label: string;
  category?: string;
  subtitle?: string;
  imageUrl?: string;
  score?: number;
  rank?: number;
  metadata?: Record<string, unknown>;
}
