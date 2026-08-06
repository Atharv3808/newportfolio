import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { certifications } from '@/data/skills'
import { staggerChild, staggerParent, viewportOnce } from '@/lib/motion'

export function Certifications() {
  if (certifications.length === 0) return null

  return (
    <Section
      id="certifications"
      eyebrow="Credentials"
      title="Certifications."
      description="Cloud AI fundamentals, data science, and the industry job simulations that came with real datasets attached."
    >
      <motion.ul
        variants={staggerParent(0.07)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid gap-px overflow-hidden rounded-2xl bg-hairline sm:grid-cols-2 lg:grid-cols-3"
      >
        {certifications.map((certification) => {
          const isLink = Boolean(certification.credentialUrl)
          const Wrapper = isLink ? 'a' : 'div'

          return (
            <motion.li key={certification.name} variants={staggerChild} className="bg-bg">
              <Wrapper
                {...(isLink
                  ? {
                      href: certification.credentialUrl,
                      target: '_blank',
                      rel: 'noreferrer noopener',
                    }
                  : {})}
                className="group flex h-full items-start justify-between gap-6 p-8 transition-colors duration-300 hover:bg-bg-subtle"
              >
                <div>
                  <h3 className="max-w-xs text-base font-medium text-text">
                    {certification.name}
                  </h3>
                  <p className="mt-2 text-sm text-text-secondary">{certification.issuer}</p>
                </div>

                {isLink && (
                  <span className="mt-1 shrink-0 text-text-tertiary transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent">
                    <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
                    <span className="sr-only">View credential (opens in a new tab)</span>
                  </span>
                )}
              </Wrapper>
            </motion.li>
          )
        })}
      </motion.ul>
    </Section>
  )
}
