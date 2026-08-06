import { useEffect } from 'react'
import { useLocation } from 'react-router'

/** Frames to keep re-checking before giving up (~half a second). */
const MAX_ATTEMPTS = 30
/** How close to its resting position the target must be to count as landed. */
const SETTLED_PX = 200

/**
 * Owns scroll position across navigations.
 *
 * React Router's own scroll restoration is a data-router feature and this app
 * uses the declarative router, so the behaviour lives here. Two cases:
 *
 * - No hash: reset to the top, the expected result of following a link.
 * - Hash: jump to that section. This is how the navbar returns to a section
 *   from a case study page — it navigates to `/#skills` rather than trying to
 *   scroll in the same tick, which cannot work because the section is not
 *   mounted yet and the reset below would immediately undo it.
 */
export function ScrollRestoration() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      return
    }

    const id = decodeURIComponent(hash.slice(1))
    let frame = 0
    let attempts = 0

    /**
     * Retries until the jump sticks.
     *
     * A single attempt is not enough. The home page is ~13,000px tall and
     * mounts in stages, so a scroll issued before it has finished laying out
     * gets clamped to whatever the document height was at that moment — which
     * is how "go to Skills" was landing in About. Re-issuing each frame lets
     * the position correct itself as the page grows, and it costs nothing
     * because the scroll is instant.
     */
    const settle = () => {
      const element = document.getElementById(id)

      if (element) {
        // `scrollIntoView` rather than manual arithmetic: it honours the
        // `scroll-margin-top` that keeps sections clear of the sticky navbar.
        element.scrollIntoView({ behavior: 'auto', block: 'start' })
        if (Math.abs(element.getBoundingClientRect().top) < SETTLED_PX) return
      }

      if (attempts++ < MAX_ATTEMPTS) frame = requestAnimationFrame(settle)
    }

    frame = requestAnimationFrame(settle)
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}
