import { useCallback, useRef } from 'react'
import { useMotionValue, useSpring, type MotionValue } from 'framer-motion'
import { transitions } from '@/lib/motion'
import { useIsTouch, usePrefersReducedMotion } from '@/hooks/useMediaQuery'

interface MagneticResult<T extends HTMLElement> {
  ref: React.RefObject<T | null>
  x: MotionValue<number>
  y: MotionValue<number>
  onPointerMove: (event: React.PointerEvent<T>) => void
  onPointerLeave: () => void
}

/**
 * Pulls an element a short distance toward the pointer while it hovers.
 *
 * Displacement is capped as a fraction of the element's own size, so a small
 * button moves a small amount — the effect reads as weight, not as the element
 * chasing the cursor. Disabled entirely on touch (there is no hover to track)
 * and under reduced motion.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.28): MagneticResult<T> {
  const ref = useRef<T>(null)
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, transitions.magnetic)
  const y = useSpring(rawY, transitions.magnetic)

  const isTouch = useIsTouch()
  const prefersReducedMotion = usePrefersReducedMotion()
  const disabled = isTouch || prefersReducedMotion

  const onPointerMove = useCallback(
    (event: React.PointerEvent<T>) => {
      const element = ref.current
      if (!element || disabled) return

      // Reading layout on pointermove is the one place this is acceptable: the
      // element is already hovered, so the read is not in a scroll hot path.
      const rect = element.getBoundingClientRect()
      const offsetX = event.clientX - (rect.left + rect.width / 2)
      const offsetY = event.clientY - (rect.top + rect.height / 2)

      rawX.set(offsetX * strength)
      rawY.set(offsetY * strength)
    },
    [disabled, rawX, rawY, strength],
  )

  const onPointerLeave = useCallback(() => {
    rawX.set(0)
    rawY.set(0)
  }, [rawX, rawY])

  return { ref, x, y, onPointerMove, onPointerLeave }
}
