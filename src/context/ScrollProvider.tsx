import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from 'react'
import Lenis from 'lenis'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'

interface ScrollContextValue {
  /** Smoothly scrolls to an element id (without `#`) or a pixel offset. */
  scrollTo: (target: string | number, offset?: number) => void
  /** Freezes scrolling — used while the loader and mobile menu are open. */
  setLocked: (locked: boolean) => void
}

const ScrollContext = createContext<ScrollContextValue | null>(null)

/** Height of the sticky navbar; anchored sections stop just below it. */
const NAV_OFFSET = -88

export function ScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    // Reduced motion means no scroll interpolation at all; the browser's own
    // instant scrolling is the correct behaviour, so Lenis never mounts.
    if (prefersReducedMotion) return

    const lenis = new Lenis({
      duration: 1.05,
      // Exponential ease-out: fast handoff from the wheel, long quiet settle.
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      // Touch devices already have momentum scrolling; overriding it feels wrong.
      syncTouch: false,
      wheelMultiplier: 1,
    })

    lenisRef.current = lenis

    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [prefersReducedMotion])

  const scrollTo = useCallback((target: string | number, offset = NAV_OFFSET) => {
    const lenis = lenisRef.current

    if (lenis) {
      lenis.scrollTo(typeof target === 'string' ? `#${target}` : target, {
        offset,
        duration: 1.2,
      })
      return
    }

    // Reduced-motion path: jump straight there.
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'auto' })
      return
    }
    const element = document.getElementById(target)
    if (!element) return
    const top = element.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top, behavior: 'auto' })
  }, [])

  const setLocked = useCallback((locked: boolean) => {
    const lenis = lenisRef.current
    if (lenis) {
      if (locked) lenis.stop()
      else lenis.start()
    }
    // Also pin the document: Lenis only governs its own wheel handling, and
    // the loader must block native keyboard and touch scrolling too.
    document.documentElement.style.overflow = locked ? 'hidden' : ''
  }, [])

  const value = useMemo(() => ({ scrollTo, setLocked }), [scrollTo, setLocked])

  return <ScrollContext value={value}>{children}</ScrollContext>
}

export function useSmoothScroll(): ScrollContextValue {
  const ctx = use(ScrollContext)
  if (!ctx) throw new Error('useSmoothScroll must be used within <ScrollProvider>')
  return ctx
}
