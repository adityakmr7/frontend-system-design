# Autocomplete System — Low Level Design (LLD)

# Overview

This document describes the Low Level Design (LLD) for a production-grade autocomplete component built for frontend system design learning.

The goal of the system is to build an autocomplete component that is:

* Performant
* Accessible
* Scalable
* Reusable
* Mobile-friendly
* Cache-aware
* Race-condition safe

This implementation focuses on:

* React architecture
* State management
* Caching strategy
* Request lifecycle
* Keyboard interactions
* Accessibility
* Rendering pipeline
* Extensible component APIs

---

# Tech Stack

| Layer            | Technology                     |
| ---------------- | ------------------------------ |
| Frontend         | React + TypeScript             |
| Styling          | Tailwind CSS                   |
| State Management | Component state + hooks        |
| Networking       | Fetch API                      |
| Build Tool       | Vite                           |
| Testing          | Vitest + React Testing Library |
| Virtualization   | react-window                   |

---

# Project Structure

```text
src/
 ├── components/
 │    ├── Autocomplete/
 │    │    ├── Autocomplete.tsx
 │    │    ├── SearchInput.tsx
 │    │    ├── SuggestionsList.tsx
 │    │    ├── SuggestionItem.tsx
 │    │    ├── LoadingState.tsx
 │    │    ├── ErrorState.tsx
 │    │    ├── EmptyState.tsx
 │    │    └── index.ts
 │
 │    ├── shared/
 │    │    ├── Spinner.tsx
 │    │    └── Icon.tsx
 │
 ├── hooks/
 │    ├── useAutocomplete.ts
 │    ├── useDebounce.ts
 │    ├── useKeyboardNavigation.ts
 │    ├── useCache.ts
 │    └── useOutsideClick.ts
 │
 ├── services/
 │    ├── searchService.ts
 │    └── cacheService.ts
 │
 ├── models/
 │    ├── suggestion.ts
 │    ├── autocomplete.ts
 │    └── cache.ts
 │
 ├── utils/
 │    ├── fuzzySearch.ts
 │    ├── normalize.ts
 │    ├── highlightMatch.ts
 │    └── requestManager.ts
 │
 ├── constants/
 │    ├── keyboard.ts
 │    └── config.ts
 │
 ├── pages/
 │    └── Playground.tsx
 │
 ├── App.tsx
 └── main.tsx
```

---

# Component Responsibilities

# Autocomplete.tsx

Main orchestration component.

Responsibilities:

* Connect hooks
* Maintain UI state
* Coordinate cache + network
* Control lifecycle
* Render popup states

---

# SearchInput.tsx

Responsible for:

* User typing
* Keyboard handling
* Focus management
* Accessibility roles
* Input events

---

# SuggestionsList.tsx

Responsible for:

* Rendering results
* Virtualization
* Highlighted state
* Empty state
* Scroll handling

---

# SuggestionItem.tsx

Responsible for:

* Rendering individual suggestion
* Mouse interactions
* Highlight rendering
* Accessibility option roles

---

# Hook Architecture

# useAutocomplete

Central controller hook.

Responsibilities:

* Query state
* Request lifecycle
* Debouncing
* Cache lookup
* Race condition handling
* Result synchronization

---

# useDebounce

Handles delayed execution.

Responsibilities:

* Reduce request frequency
* Improve perceived performance
* Prevent API flooding

Default debounce:

```text
300ms
```

---

# useKeyboardNavigation

Handles:

* Arrow navigation
* Enter selection
* Escape dismissal
* Focus movement

Maintains:

```text
highlightedIndex
```

---

# useCache

Responsible for:

* Query-result mapping
* Cache lookup
* Cache writes
* Cache expiration
* LRU cleanup

---

# Data Models

# Suggestion Model

```text
Suggestion
 ├── id
 ├── label
 ├── category
 ├── subtitle
 ├── imageUrl
 └── metadata
```

---

# Cache Model

```text
Cache
 ├── query
 ├── results
 ├── timestamp
 └── ttl
```

---

# Controller State

```text
ControllerState
 ├── query
 ├── loading
 ├── error
 ├── isOpen
 ├── highlightedIndex
 └── results
```

---

# Request Lifecycle

```text
User Types
      ↓
Minimum Query Check
      ↓
Debounce
      ↓
Cache Lookup
      ↓
Cache Hit?
   ↓        ↓
 Yes        No
 ↓          ↓
Render    Fetch
             ↓
Response Validation
             ↓
Cache Write
             ↓
Render Results
```

---

# Race Condition Handling

Autocomplete requests may return out of order.

Problem:

```text
Request A → "fa"
Request B → "fac"
```

Sometimes:

```text
"fac" returns first
"fa" returns later
```

Solution:

* Bind responses to issuing query
* Render only if response query matches current input
* Store all responses in cache
* Ignore stale UI updates

---

# Caching Strategy

# Query-Based Cache

```text
cache[query] → results
```

Example:

```text
cache["react"]
cache["redux"]
cache["react native"]
```

---

# Cache Benefits

* Instant repeated searches
* Faster backspace handling
* Reduced server load
* Better perceived performance

---

# Cache Eviction Strategy

Long-lived sessions can consume memory.

Eviction strategy:

* LRU (Least Recently Used)
* TTL-based expiration
* Max cache size threshold

---

# Accessibility Design

# ARIA Roles

| Element           | Role     |
| ----------------- | -------- |
| Input             | combobox |
| Results Container | listbox  |
| Result Item       | option   |

---

# Accessibility Attributes

| Attribute             | Purpose                 |
| --------------------- | ----------------------- |
| aria-expanded         | Popup visibility        |
| aria-activedescendant | Active option           |
| aria-live             | Announce result updates |
| aria-autocomplete     | Autocomplete mode       |

---

# Keyboard Interactions

| Key        | Action        |
| ---------- | ------------- |
| Arrow Down | Next item     |
| Arrow Up   | Previous item |
| Enter      | Select item   |
| Escape     | Close popup   |
| Tab        | Focus next    |

---

# UX States

Autocomplete must handle:

```text
Idle
Typing
Loading
Results
Empty
Error
Offline
Selected
```

---

# Mobile UX Considerations

* Large touch targets
* Dynamic dropdown positioning
* Keyboard-safe spacing
* Disable autocorrect/autocomplete
* Responsive suggestion layout

---

# Performance Optimizations

# Debouncing

Reduces:

* Request frequency
* Backend load
* Unnecessary rendering

---

# Virtualized Lists

Used for:

```text
1000+ suggestions
```

Benefits:

* Lower memory usage
* Faster rendering
* Smooth scrolling

---

# Memoization

Prevent unnecessary renders for:

* Suggestion items
* Popup container
* Expensive formatting

---

# Error Handling

System should handle:

* API timeout
* Server failures
* Offline mode
* Empty responses
* Invalid payloads

---

# Search API Contract

```text
GET /search?q=<query>
```

Response:

```text
{
  query,
  results,
  total,
  nextCursor
}
```

---

# Future Improvements

# Fuzzy Search

Support:

```text
raect → react
```

using:

* Levenshtein distance
* Search engine fuzzy ranking

---

# AI Suggestions

Future systems may support:

* Semantic search
* Personalized ranking
* Context-aware suggestions

---

# Analytics Layer

Track:

* Most searched queries
* Most selected suggestions
* CTR
* Search latency
* Abandoned searches

---

# Testing Strategy

# Unit Tests

Test:

* Debouncing
* Cache logic
* Keyboard navigation
* Query matching
* Request lifecycle

---

# Integration Tests

Test:

* Full typing flow
* Rendering pipeline
* Race conditions
* Accessibility behavior

---

# End-to-End Tests

Test:

* Real search interaction
* Keyboard-only navigation
* Mobile responsiveness
* Screen reader compatibility

---

# Key Engineering Takeaways

Building a production-grade autocomplete system involves much more than rendering a dropdown.

The system must carefully manage:

* asynchronous state
* network unpredictability
* rendering performance
* accessibility
* caching
* memory usage
* interaction design

A well-designed autocomplete component demonstrates many of the core principles behind modern frontend system design.
