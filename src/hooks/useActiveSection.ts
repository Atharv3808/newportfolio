import { useEffect, useState } from 'react'

/**
 * Tracks which section is currently dominant in the viewport.
 *
 * Uses a single IntersectionObserver over all targets rather than scroll
 * arithmetic, so tracking costs nothing during scroll. The root margin biases
 * the "active" band toward the upper-middle of the screen, which is where a
 * reader's attention actually sits — a section counts as active once its
 * heading has cleared the navbar, not when its last pixel leaves.
 */
export function useActiveSection(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)

    if (elements.length === 0) return

    // Ratio per target, so overlapping sections resolve to the most visible.
    const ratios = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }

        let best: string | null = null
        let bestRatio = 0
        for (const [id, ratio] of ratios) {
          if (ratio > bestRatio) {
            best = id
            bestRatio = ratio
          }
        }

        // Keep the last active section rather than clearing between sections;
        // a nav indicator that blinks off mid-scroll looks broken.
        if (best) setActive(best)
      },
      {
        rootMargin: '-88px 0px -45% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85, 1],
      },
    )

    for (const element of elements) observer.observe(element)
    return () => observer.disconnect()
  }, [ids])

  return active
}
