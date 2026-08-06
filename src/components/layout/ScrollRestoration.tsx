import { useEffect } from 'react'
import { useLocation } from 'react-router'

/**
 * Resets scroll on navigation.
 *
 * React Router's own scroll restoration is a data-router feature; this app uses
 * the declarative router, so the behaviour is implemented here. A hash in the
 * URL is left alone — the anchor handling in ScrollProvider owns that case.
 */
export function ScrollRestoration() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}
