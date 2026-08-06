import { motion, type Variants } from 'framer-motion'
import type { ElementType, ReactNode } from 'react'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { revealVariants, staticVariants, viewportOnce } from '@/lib/motion'
import { cn } from '@/lib/cn'

interface RevealProps {
  children: ReactNode
  className?: string
  /** Seconds to hold before starting — use to phrase a group of reveals. */
  delay?: number
  /** Rendered element. Defaults to `div`; pass `li`, `article`, etc. */
  as?: ElementType
  /** Override the default rise-and-fade. */
  variants?: Variants
}

/**
 * Scroll-triggered entrance. Reveals once and stays revealed — re-animating on
 * every pass makes a long page feel restless.
 *
 * Under `prefers-reduced-motion` the element fades in place with no transform
 * or blur, so content still arrives with the page's rhythm but nothing moves.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = 'div',
  variants,
}: RevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const MotionTag = motion[as as 'div']

  const resolved = prefersReducedMotion ? staticVariants : (variants ?? revealVariants)

  return (
    <MotionTag
      className={cn(className)}
      variants={resolved}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </MotionTag>
  )
}
