import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { site } from '@/data/site'
import { greetings } from '@/data/greetings'
import { BrandMark } from '@/components/ui/BrandMark'
import { EASE_OUT_SOFT, transitions } from '@/lib/motion'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { useSmoothScroll } from '@/context/ScrollProvider'

const SESSION_KEY = 'portfolio.loaded'

/** How long each greeting holds before the next one begins. */
const GREETING_MS = 820

/**
 * Floor on the intro, expressed in greetings rather than milliseconds.
 *
 * This is the one number worth understanding. The overlay is opaque, so every
 * millisecond it is up is added directly to Largest Contentful Paint — the
 * hero paragraph underneath cannot be the largest painted element until the
 * loader has gone. Four greetings is 3.3s, which lands inside the intended
 * three-to-five-second window and costs roughly 2.4s of LCP.
 *
 * Assets are ready in a few hundred milliseconds on a warm connection, so on
 * most visits it is this floor — not the loading — that decides how long
 * someone waits. Drop it to 2 to halve that; the sequence still reads as
 * deliberate rather than as a flash.
 */
const MIN_GREETINGS = 4
const MIN_DURATION_MS = GREETING_MS * MIN_GREETINGS

/** Ceiling, in case a font or chunk never resolves. */
const MAX_DURATION_MS = 6_000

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
 *
 * The brand mark is the centrepiece. Greetings cycle beneath it and never
 * cross it; the wordmark, counter and progress rule stay exactly where they
 * were at the foot of the screen.
 */
export function Loader() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const { setLocked } = useSmoothScroll()

  const [visible, setVisible] = useState(() => !alreadyLoadedThisSession())
  const [progress, setProgress] = useState(0)
  const [greetingIndex, setGreetingIndex] = useState(0)
  const startedAt = useRef(performance.now())

  // Cycle greetings on their own timer, independent of load progress, so the
  // rhythm stays even however long the assets take.
  useEffect(() => {
    if (!visible) return
    const id = setInterval(
      () => setGreetingIndex((i) => (i + 1) % greetings.length),
      GREETING_MS,
    )
    return () => clearInterval(id)
  }, [visible])

  useEffect(() => {
    if (!visible) return

    setLocked(true)

    let frame = 0
    let settled = false

    // Real signals: webfont ready and window load. Progress eases toward 92%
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
        const done = settled && timeFraction >= 1
        const ceiling = done ? 100 : 92
        // Asymptotic while waiting — fast at first, slow near the ceiling, so
        // the bar never sits still. Once the real signals are in it closes the
        // last stretch three times quicker; an asymptote that crawls to 100
        // adds most of a second to the intro for no benefit.
        const next = current + (ceiling - current) * (done ? 0.18 : 0.05)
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
    }, 140)

    return () => clearTimeout(timeout)
  }, [progress, setLocked])

  const greeting = greetings[greetingIndex] ?? greetings[0]!

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-90 flex flex-col bg-bg"
          initial={{ opacity: 1 }}
          exit={{
            // Dissolve rather than cut. The page underneath is already painted,
            // so easing this layer away reveals it — no flash, and LCP fires
            // partway through the fade instead of waiting for a hard swap.
            opacity: 0,
            scale: prefersReducedMotion ? 1 : 1.03,
            filter: prefersReducedMotion ? 'blur(0px)' : 'blur(6px)',
            transition: { duration: 0.62, ease: EASE_OUT_SOFT },
          }}
        >
          <Backdrop greetingIndex={greetingIndex} reduced={prefersReducedMotion} />

          {/* Centrepiece: the mark, with the greeting beneath it. */}
          <div className="relative flex flex-1 flex-col items-center justify-center gap-10 px-6">
            <LogoStage reduced={prefersReducedMotion} />

            {/* Fixed height, so a greeting three times the width of another
                never nudges the mark above it. */}
            <div className="relative flex h-14 w-full items-center justify-center">
              <AnimatePresence initial={false}>
                <motion.span
                  key={greetingIndex}
                  lang={greeting.lang}
                  dir="auto"
                  className="absolute text-center text-title font-light tracking-[0.06em] text-text/70"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 10, filter: 'blur(8px)' }
                  }
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 1, y: 0, filter: 'blur(0px)' }
                  }
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -12, filter: 'blur(6px)' }
                  }
                  transition={{ duration: 0.32, ease: EASE_OUT_SOFT }}
                >
                  {greeting.text}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Existing loader furniture, unchanged. */}
          <div className="shell relative pb-16 md:pb-20">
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

/**
 * The mark, breathing.
 *
 * Two concentric halos sit behind it and expand outward on a long loop. Both
 * are `scale`/`opacity` only, so the whole stage stays on the compositor.
 */
function LogoStage({ reduced }: { reduced: boolean }) {
  return (
    <motion.div
      className="relative grid place-items-center"
      initial={{ opacity: 0, scale: reduced ? 1 : 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      // Gently scales down as the loader leaves, per the exit sequence.
      exit={{ opacity: 0, scale: reduced ? 1 : 0.94 }}
      transition={{ duration: 0.7, ease: EASE_OUT_SOFT }}
    >
      {!reduced && (
        <>
          <motion.span
            aria-hidden="true"
            className="absolute size-24 rounded-full border border-accent/25"
            animate={{ scale: [1, 1.9], opacity: [0.5, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.span
            aria-hidden="true"
            className="absolute size-24 rounded-full border border-accent/20"
            animate={{ scale: [1, 1.9], opacity: [0.4, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeOut', delay: 1.7 }}
          />
        </>
      )}

      {/* Soft glow behind the mark. */}
      <motion.span
        aria-hidden="true"
        className="absolute size-40 rounded-full"
        style={{
          background:
            'radial-gradient(circle, var(--accent-soft) 0%, transparent 65%)',
        }}
        animate={reduced ? undefined : { opacity: [0.55, 0.9, 0.55] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        animate={reduced ? undefined : { scale: [1, 1.035, 1] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <BrandMark size={88} />
      </motion.div>
    </motion.div>
  )
}

/** Deterministic so the field is identical on every load. */
const PARTICLES = Array.from({ length: 14 }, (_, i) => {
  const golden = (i * 137.508) % 360
  return {
    id: i,
    left: 8 + ((golden / 360) * 84),
    top: 10 + (((i * 61) % 100) * 0.8),
    size: i % 3 === 0 ? 3 : 2,
    drift: i % 2 === 0 ? 22 : -18,
    duration: 9 + (i % 5) * 1.6,
    delay: (i % 7) * 0.55,
  }
})

/**
 * Background layers: a wash that shifts with each greeting, a fine grain, and
 * a slow particle field.
 *
 * The wash is the only thing that reacts to the greeting, and it moves by a
 * few percent over more than a second — meant to be felt rather than seen.
 * Grain is a single inline SVG turbulence rasterised once by the browser, not
 * an animation.
 */
function Backdrop({ greetingIndex, reduced }: { greetingIndex: number; reduced: boolean }) {
  // Walks slowly around the centre instead of jumping, so consecutive
  // greetings never snap the light to the opposite side.
  const angle = (greetingIndex * 47) % 360
  const x = 50 + Math.cos((angle * Math.PI) / 180) * 12
  const y = 42 + Math.sin((angle * Math.PI) / 180) * 8

  const grain = useMemo(
    () =>
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
    [],
  )

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        animate={{
          background: `radial-gradient(58% 44% at ${x}% ${y}%, var(--accent-soft) 0%, transparent 70%)`,
        }}
        transition={{ duration: 1.4, ease: 'easeInOut' }}
      />

      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{ backgroundImage: grain, backgroundRepeat: 'repeat' }}
      />

      {!reduced &&
        PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-accent/30"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{ y: [0, p.drift, 0], opacity: [0, 0.7, 0] }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: p.delay,
            }}
          />
        ))}
    </div>
  )
}
