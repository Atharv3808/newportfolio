import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { site } from '@/data/site'
import { EASE_OUT_SOFT, transitions } from '@/lib/motion'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { useSmoothScroll } from '@/context/ScrollProvider'

const SESSION_KEY = 'portfolio.loaded'

/**
 * Floor on the intro so it reads as intentional rather than as a stall.
 *
 * Kept deliberately short: the overlay is opaque, so every millisecond it is
 * up is a millisecond added to Largest Contentful Paint. Long enough to
 * register as a considered entrance, short enough not to cost the score.
 */
const MIN_DURATION_MS = 550
/** Ceiling, in case a font or chunk never resolves. */
const MAX_DURATION_MS = 2_500

function alreadyLoadedThisSession(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}

/**
 * First-load intro.
 *
 * Shown once per session — a returning visitor navigating back should not sit
 * through it again. It covers the page rather than replacing it, so the real
 * content is in the DOM and painted underneath from the first frame; crawlers
 * and screen readers never see the overlay at all (`aria-hidden`, and the
 * scroll lock lifts the moment it leaves).
 */
export function Loader() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const { setLocked } = useSmoothScroll()

  const [visible, setVisible] = useState(
    () => !alreadyLoadedThisSession() && !prefersReducedMotion,
  )
  const [progress, setProgress] = useState(0)
  const startedAt = useRef(performance.now())

  useEffect(() => {
    if (!visible) return

    setLocked(true)

    let frame = 0
    let settled = false

    // Real signals: webfont ready and window load. Progress eases toward 90%
    // while waiting so the bar never sits still, then completes on the signal.
    const ready = Promise.race([
      Promise.all([
        document.fonts?.ready ?? Promise.resolve(),
        new Promise<void>((resolve) => {
          if (document.readyState === 'complete') resolve()
          else window.addEventListener('load', () => resolve(), { once: true })
        }),
      ]),
      new Promise((resolve) => setTimeout(resolve, MAX_DURATION_MS)),
    ])

    void ready.then(() => {
      settled = true
    })

    const tick = () => {
      const elapsed = performance.now() - startedAt.current
      const timeFraction = Math.min(elapsed / MIN_DURATION_MS, 1)

      setProgress((current) => {
        const ceiling = settled && timeFraction >= 1 ? 100 : 92
        // Asymptotic approach: fast at first, slow near the ceiling.
        const next = current + (ceiling - current) * 0.08
        return next > 99.4 ? 100 : next
      })

      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(frame)
  }, [visible, setLocked])

  useEffect(() => {
    if (progress < 100) return

    const timeout = setTimeout(() => {
      setVisible(false)
      setLocked(false)
      try {
        sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        /* storage unavailable — the intro will replay next navigation */
      }
    }, 120)

    return () => clearTimeout(timeout)
  }, [progress, setLocked])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-90 flex flex-col justify-end bg-bg"
          // Revealed by clipping away from the top rather than by sliding the
          // whole panel up. Two reasons: the hero — which is what the visitor
          // came for, and the Largest Contentful Paint element — is uncovered
          // first instead of last, and the loader's own wordmark stays put at
          // the bottom while the page arrives above it.
          initial={{ clipPath: 'inset(0% 0 0 0)' }}
          exit={{
            clipPath: 'inset(100% 0 0 0)',
            transition: { duration: 0.6, ease: EASE_OUT_SOFT },
          }}
        >
          <div className="shell pb-16 md:pb-20">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transitions.slower, delay: 0.1 }}
              className="flex items-end justify-between gap-8"
            >
              <div>
                <p className="text-eyebrow uppercase text-text-tertiary">{site.role}</p>
                <p className="mt-3 text-title font-medium tracking-tight text-text">
                  {site.name}
                </p>
              </div>
              <p className="font-mono text-caption tabular-nums text-text-tertiary">
                {Math.round(progress).toString().padStart(3, '0')}
              </p>
            </motion.div>

            <div className="mt-8 h-px w-full overflow-hidden bg-hairline">
              <motion.div
                className="h-full origin-left bg-accent"
                style={{ scaleX: progress / 100 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
