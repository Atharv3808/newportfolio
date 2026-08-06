import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { maskChild, staggerParent, staticVariants, viewportOnce } from '@/lib/motion'
import { cn } from '@/lib/cn'

interface TextRevealProps {
  text: string
  className?: string
  /** Anchor id, so a section heading can be referenced by aria-labelledby. */
  id?: string
  /** Heading level or element to render. */
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  /** Per-word offset. Lower reads as one motion, higher as a sequence. */
  stagger?: number
  delay?: number
}

/**
 * Word-by-word mask reveal for headlines.
 *
 * The real string is always present in the DOM as a single readable node, and
 * the animated copy is `aria-hidden` — so screen readers and crawlers get a
 * normal heading and never hear it spelled out one word at a time.
 */
export function TextReveal({
  text,
  className,
  id,
  as = 'h2',
  stagger = 0.055,
  delay = 0,
}: TextRevealProps) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const words = useMemo(() => text.split(' '), [text])

  const MotionTag = motion[as]

  if (prefersReducedMotion) {
    return (
      <MotionTag
        id={id}
        className={cn(className)}
        variants={staticVariants}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {text}
      </MotionTag>
    )
  }

  return (
    <MotionTag
      id={id}
      className={cn(className)}
      variants={staggerParent(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span
            // Words repeat within a headline, so index is part of the identity.
            key={`${word}-${index}`}
            className="inline-block overflow-hidden align-bottom"
            style={{
              // Descenders (g, y, p) sit below the baseline and would be
              // clipped by overflow-hidden without this allowance.
              paddingBottom: '0.14em',
              marginBottom: '-0.14em',
              // A trailing space inside an inline-block collapses away, so the
              // inter-word gap has to be a real margin.
              marginRight: index < words.length - 1 ? '0.26em' : undefined,
            }}
          >
            <motion.span className="inline-block" variants={maskChild}>
              {word}
            </motion.span>
          </span>
        ))}
      </span>
    </MotionTag>
  )
}
