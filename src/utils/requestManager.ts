/**
 * requestManager
 *
 * Manages in-flight fetch requests with AbortController to
 * prevent race conditions and stale responses.
 *
 * Usage:
 *   const manager = createRequestManager();
 *   const signal = manager.next();          // cancels previous request
 *   const results = await fetch(url, { signal });
 */
export interface RequestManager {
  /** Cancel the previous request and return a signal for the next one. */
  next: () => AbortSignal;
  /** Cancel the current in-flight request. */
  cancel: () => void;
}

export function createRequestManager(): RequestManager {
  let controller: AbortController | null = null;

  return {
    next() {
      if (controller) controller.abort();
      controller = new AbortController();
      return controller.signal;
    },
    cancel() {
      if (controller) {
        controller.abort();
        controller = null;
      }
    },
  };
}
