import { useEffect, useState, type RefObject } from 'react'

/**
 * True only while the referenced element is on screen *and* the tab is
 * foregrounded.
 *
 * Both conditions matter: an off-screen canvas that keeps rendering burns
 * battery for nothing, and a backgrounded tab keeps a WebGL loop alive on some
 * platforms even after rAF throttling. Callers use this to swap the R3F
 * frameloop between `always` and `never`.
 */
export function useCanvasActive(ref: RefObject<HTMLElement | null>): boolean {
  const [onScreen, setOnScreen] = useState(true)
  const [tabVisible, setTabVisible] = useState(
    () => typeof document === 'undefined' || !document.hidden,
  )

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry?.isIntersecting ?? false),
      // A little margin keeps the scene warm just before it scrolls back in,
      // so there is no visible first-frame hitch.
      { rootMargin: '200px 0px' },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])

  useEffect(() => {
    const onVisibilityChange = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => document.removeEventListener('visibilitychange', onVisibilityChange)
  }, [])

  return onScreen && tabVisible
}
