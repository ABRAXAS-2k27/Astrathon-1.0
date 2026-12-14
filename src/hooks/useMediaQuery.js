
import { useCallback, useSyncExternalStore } from "react";

const EMPTY = () => () => {};

/**
 * Subscribes to a media query without unnecessary
 * re-renders caused by resize events.
 */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onStoreChange) => {
      if (
        typeof window === "undefined" ||
        typeof window.matchMedia !== "function"
      ) {
        return EMPTY();
      }

      const list = window.matchMedia(query);

      list.addEventListener("change", onStoreChange);

      return () => list.removeEventListener("change", onStoreChange);
    },
    [query]
  );

  const getSnapshot = useCallback(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return false;
    }

    return window.matchMedia(query).matches;
  }, [query]);

  return useSyncExternalStore(
    subscribe,
    getSnapshot,
    () => false
  );
}

/** True when the visitor prefers reduced motion. */
export function usePrefersReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

/** Matches Tailwind's sm breakpoint (639px). */
export function useIsCompact() {
  return useMediaQuery("(max-width: 639px)");
}
