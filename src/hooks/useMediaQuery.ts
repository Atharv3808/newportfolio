import { useCallback, useMemo, useSyncExternalStore } from 'react'

/**
 * Subscribes to a CSS media query.
 *
 * Uses `useSyncExternalStore` rather than effect-and-state so the first render
 * already has the correct value — important for `prefers-reduced-motion`,
 * where a one-frame wrong answer would let an animation start before it is
 * suppressed.
 */
export function useMediaQuery(query: string): boolean {
  const mql = useMemo(
    () => (typeof window === 'undefined' ? null : window.matchMedia(query)),
    [query],
  )

  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!mql) return () => {}
      mql.addEventListener('change', onChange)
      return () => mql.removeEventListener('change', onChange)
    },
    [mql],
  )

  return useSyncExternalStore(
    subscribe,
    () => mql?.matches ?? false,
    () => false,
  )
}

export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}

export function usePrefersReducedTransparency(): boolean {
  return useMediaQuery('(prefers-reduced-transparency: reduce)')
}

/** True on coarse pointers (touch) — used to disable hover-only affordances. */
export function useIsTouch(): boolean {
  return useMediaQuery('(hover: none) and (pointer: coarse)')
}
