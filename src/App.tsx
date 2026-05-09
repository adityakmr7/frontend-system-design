import React, { useState } from 'react';
import { Autocomplete } from './components/Autocomplete';
import type { Suggestion } from './models/suggestion';
import './App.css';

function App() {
  const [selected, setSelected] = useState<Suggestion | null>(null);

  const handleSelect = (suggestion: Suggestion) => {
    setSelected(suggestion);
  };

  return (
    <main className="app-page">
      {/* ── Hero ── */}
      <header className="app-hero">
        <span className="app-badge">Frontend System Design · LLD</span>
        <h1 className="app-title">Autocomplete</h1>
        <p className="app-subtitle">
          Production-grade · Cache-aware · Race-condition safe · Accessible
        </p>
      </header>

      {/* ── Demo ── */}
      <section className="app-demo" aria-label="Autocomplete demo">
        <div className="app-demo-inner">
          <Autocomplete
            placeholder="Search for a topic… (e.g. React, TypeScript)"
            onSelect={handleSelect}
          />

          {selected && (
            <div className="app-selected" role="status" aria-live="polite">
              <span className="app-selected-label">Selected</span>
              <span className="app-selected-value">{selected.label}</span>
              {selected.category && (
                <span className="app-selected-category">{selected.category}</span>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── Feature Pills ── */}
      <section className="app-features" aria-label="Feature highlights">
        {FEATURES.map((f) => (
          <div key={f.label} className="app-feature-pill">
            <span className="app-feature-icon" aria-hidden="true">{f.icon}</span>
            <span>{f.label}</span>
          </div>
        ))}
      </section>

      {/* ── Architecture Cards ── */}
      <section className="app-cards" aria-label="Architecture overview">
        {ARCH.map((card) => (
          <article key={card.title} className="app-card">
            <h2>{card.title}</h2>
            <p>{card.desc}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

const FEATURES = [
  { icon: '⚡', label: 'Debounced (300ms)' },
  { icon: '🗄️', label: 'LRU Cache + TTL' },
  { icon: '🔄', label: 'Race-condition safe' },
  { icon: '🚫', label: 'AbortController' },
  { icon: '📡', label: 'Offline detection' },
  { icon: '♿', label: 'WCAG Accessible' },
  { icon: '⌨️', label: 'Keyboard nav' },
  { icon: '📊', label: 'Analytics built-in' },
];

const ARCH = [
  {
    title: 'useAutocomplete',
    desc: 'Central controller — wires debounce, cache, request lifecycle, offline detection, and analytics into a single hook.',
  },
  {
    title: 'useCache',
    desc: 'In-memory LRU cache with TTL expiration. Instant results on repeat queries, zero network calls.',
  },
  {
    title: 'requestManager',
    desc: 'AbortController wrapper that cancels in-flight requests on each keystroke, eliminating stale responses.',
  },
  {
    title: 'analyticsService',
    desc: 'Tracks search latency, CTR, abandonment and errors. Swap the dispatch body for any analytics provider.',
  },
];

export default App;
