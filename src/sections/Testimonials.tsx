import { motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { testimonials } from '@/data/writing'
import { staggerChild, staggerParent, transitions, viewportOnce } from '@/lib/motion'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'

export function Testimonials() {
  const prefersReducedMotion = usePrefersReducedMotion()

  // Self-hides while there are no real quotes. Invented praise attributed to a
  // named person at a named company is the one thing on a portfolio that is
  // dishonest rather than merely unfinished.
  if (testimonials.length === 0) return null

  return (
    <Section
      id="testimonials"
      tone="subtle"
      eyebrow="References"
      title="What the people who hired me say."
      description="All four ran the teams the work shipped into."
    >
      <motion.ul
        variants={staggerParent(0.09)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        // Masonry-adjacent: two balanced columns rather than a carousel, so
        // every quote is readable at once and nothing is hidden behind a
        // control the visitor has to discover.
        className="grid gap-4 md:grid-cols-2"
      >
        {testimonials.map((testimonial) => (
          <motion.li key={testimonial.name} variants={staggerChild} className="h-full">
            <motion.figure
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={transitions.base}
              className="flex h-full flex-col justify-between rounded-2xl border border-hairline bg-bg-elevated p-8 shadow-soft-sm transition-[border-color,box-shadow] duration-300 hover:border-hairline-strong hover:shadow-soft-md md:p-10"
            >
              <blockquote className="text-lead font-light leading-relaxed text-text">
                <span aria-hidden="true" className="text-accent">
                  “
                </span>
                {testimonial.quote}
                <span aria-hidden="true" className="text-accent">
                  ”
                </span>
              </blockquote>

              <figcaption className="mt-10 flex items-center gap-4 border-t border-hairline pt-6">
                {/* Initials rather than a stock avatar — an invented face on a
                    real quote would be a small lie. */}
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-accent-soft text-caption font-medium text-accent"
                >
                  {testimonial.name
                    .split(' ')
                    .map((part) => part[0])
                    .join('')}
                </span>
                <div>
                  <p className="text-sm font-medium text-text">{testimonial.name}</p>
                  <p className="mt-0.5 text-caption text-text-tertiary">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </figcaption>
            </motion.figure>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  )
}
