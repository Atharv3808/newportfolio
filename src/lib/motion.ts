import type { Transition, Variants } from 'framer-motion'

/**
 * Shared motion language. Every animation in the app pulls its timing from
 * here so the whole site moves with one personality: 200–600ms, eased out,
 * never bouncy.
 */

type CubicBezier = [number, number, number, number]

/** Matches `--ease-out-soft` in globals.css. */
export const EASE_OUT_SOFT: CubicBezier = [0.16, 1, 0.3, 1]
/** Matches `--ease-in-out-soft` in globals.css. */
export const EASE_IN_OUT_SOFT: CubicBezier = [0.65, 0, 0.35, 1]

export const DURATION = {
  fast: 0.2,
  base: 0.35,
  slow: 0.5,
  slower: 0.6,
} as const

export const transitions = {
  fast: { duration: DURATION.fast, ease: EASE_OUT_SOFT },
  base: { duration: DURATION.base, ease: EASE_OUT_SOFT },
  slow: { duration: DURATION.slow, ease: EASE_OUT_SOFT },
  slower: { duration: DURATION.slower, ease: EASE_OUT_SOFT },
  /** For elements that follow a pointer — critically damped, no overshoot. */
  magnetic: { type: 'spring', stiffness: 220, damping: 26, mass: 0.6 },
} satisfies Record<string, Transition>

/** Standard section entrance: rise + fade, with an optional blur bloom. */
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: transitions.slower,
  },
}

/** Parent that releases children in sequence. */
export function staggerParent(stagger = 0.08, delay = 0): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  }
}

/** Child of `staggerParent` — inherits timing from the parent. */
export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: transitions.slow },
}

/** Word-level mask reveal, used for headline typography. */
export const maskChild: Variants = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: DURATION.slower, ease: EASE_OUT_SOFT } },
}

/**
 * Collapses any variant set to an instant opacity swap. Applied when the user
 * has asked for reduced motion, so content still appears but nothing moves.
 */
export const staticVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.01 } },
}

/** Shared `whileInView` config — reveal once, slightly before full entry. */
export const viewportOnce = { once: true, margin: '0px 0px -12% 0px' } as const
