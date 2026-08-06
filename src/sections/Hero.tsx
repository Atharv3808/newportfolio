import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { lazy, Suspense, useRef } from 'react'
import { Button } from '@/components/ui/Button'
import { site } from '@/data/site'
import { EASE_OUT_SOFT, transitions } from '@/lib/motion'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { useSmoothScroll } from '@/context/ScrollProvider'
import { useDevice } from '@/context/DeviceProvider'

// The whole WebGL stack sits behind this boundary, so it never blocks the
// hero's text from painting.
const HeroCanvas = lazy(() =>
  import('@/components/three/HeroCanvas').then((m) => ({ default: m.HeroCanvas })),
)

const HEADLINE = ['Building AI systems', 'that solve', 'real-world problems.']

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const { scrollTo } = useSmoothScroll()
  const { disable3D } = useDevice()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  // The copy drifts up and dissolves slightly faster than the page scrolls,
  // which is what makes the section feel layered rather than flat.
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0])

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-24"
    >
      {!disable3D && (
        <Suspense fallback={null}>
          <HeroCanvas />
        </Suspense>
      )}
      {disable3D && <StaticBackdrop />}

      <motion.div
        className="shell relative z-10"
        style={prefersReducedMotion ? undefined : { y: copyY, opacity: copyOpacity }}
      >
        <div className="max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transitions.slower, delay: 0.08 }}
            className="inline-flex items-center gap-3 rounded-full border border-hairline bg-bg-elevated/60 px-4 py-2 text-caption text-text-secondary backdrop-blur-sm"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {site.availability}
          </motion.p>

          <h1
            id="hero-heading"
            className="mt-8 text-display-xl font-medium tracking-tight text-text"
          >
            {/* The full sentence is one heading; the per-line masking below is
                presentational, so assistive tech reads it normally. */}
            <span className="sr-only">{HEADLINE.join(' ')}</span>
            <span aria-hidden="true" className="block">
              {HEADLINE.map((line, index) => (
                <span key={line} className="block overflow-hidden pb-[0.08em]">
                  <motion.span
                    className="block"
                    initial={prefersReducedMotion ? { opacity: 0 } : { y: '112%' }}
                    animate={prefersReducedMotion ? { opacity: 1 } : { y: '0%' }}
                    // Tight on purpose. This is the Largest Contentful Paint
                    // element, so every frame it spends masked is added
                    // directly to the metric.
                    transition={{
                      duration: 0.62,
                      ease: EASE_OUT_SOFT,
                      delay: 0.12 + index * 0.07,
                    }}
                  >
                    {/* The closing clause carries the only accent colour above
                        the fold — one emphasis, not three. */}
                    {index === HEADLINE.length - 1 ? (
                      <span className="text-accent">{line}</span>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            // This paragraph is the Largest Contentful Paint element — it has
            // more painted area than any single headline line. Its entrance is
            // kept short because LCP is recorded when it finishes.
            transition={{ ...transitions.base, delay: 0.24 }}
            className="mt-8 max-w-xl text-lead text-text-secondary"
          >
            {site.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...transitions.slower, delay: 0.54 }}
            className="mt-12 flex flex-wrap items-center gap-4"
          >
            <Button size="lg" onClick={() => scrollTo('projects')}>
              View projects
            </Button>
            <Button as="a" href={site.resumeHref} size="lg" variant="secondary" download>
              Download resume
              <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
            </Button>
          </motion.div>
        </div>
      </motion.div>

      <ScrollIndicator onActivate={() => scrollTo('about')} />
    </section>
  )
}

function ScrollIndicator({ onActivate }: { onActivate: () => void }) {
  const prefersReducedMotion = usePrefersReducedMotion()

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ ...transitions.slower, delay: 0.85 }}
      className="absolute inset-x-0 bottom-8 z-10 flex justify-center"
    >
      <button
        type="button"
        onClick={onActivate}
        className="group flex flex-col items-center gap-3 rounded-full px-4 py-2 text-text-tertiary transition-colors hover:text-text-secondary"
      >
        <span className="text-eyebrow uppercase">Scroll</span>
        <motion.span
          aria-hidden="true"
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} strokeWidth={1.5} />
        </motion.span>
        <span className="sr-only">Scroll to the about section</span>
      </button>
    </motion.div>
  )
}

/**
 * Shown in place of the canvas when 3D is unavailable or unwanted. Built from
 * the same tokens as the scene so the hero still has depth and a focal point.
 */
function StaticBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(58% 46% at 62% 38%, var(--accent-soft) 0%, transparent 72%)',
        }}
      />
      <div
        className="absolute top-1/4 right-[8%] hidden size-[26rem] rounded-full opacity-70 lg:block"
        style={{
          background:
            'radial-gradient(circle at 38% 32%, var(--accent-soft), transparent 62%)',
          border: '1px solid var(--hairline)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-1/3"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--bg) 94%)' }}
      />
    </div>
  )
}
