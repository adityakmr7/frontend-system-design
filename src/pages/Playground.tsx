import React from 'react';
import { Autocomplete } from '../components/Autocomplete';
import type { Suggestion } from '../models/suggestion';

/**
 * Playground page
 *
 * A dev-only sandbox for testing and demoing the Autocomplete component
 * with various configurations.
 */
const Playground: React.FC = () => {
  const handleSelect = (suggestion: Suggestion) => {
    console.log('Selected:', suggestion);
  };

  return (
    <main id="playground-page">
      <h1>Autocomplete Playground</h1>
      <p>Type at least 2 characters to see suggestions.</p>

      <section aria-label="Default autocomplete demo">
        <h2>Default</h2>
        <Autocomplete
          placeholder="Search anything…"
          onSelect={handleSelect}
        />
      </section>

      <section aria-label="Custom placeholder demo">
        <h2>Custom Placeholder</h2>
        <Autocomplete
          placeholder="Search for a topic…"
          onSelect={handleSelect}
        />
      </section>
    </main>
  );
};

export default Playground;
