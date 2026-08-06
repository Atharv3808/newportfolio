import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { achievements, education, highlightMetrics } from '@/data/experience'
import { site } from '@/data/site'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { staggerChild, staggerParent, viewportOnce } from '@/lib/motion'

/** The narrative, drawn from the profile summary. */
const STORY = [
  'I build AI products that solve real business problems — not just AI demos. I design and ship production-ready applications that automate workflows, improve efficiency, and create measurable business impact.',
  'My work spans generative AI, AI agents, LLM-powered applications, AI SaaS platforms, OCR systems, intelligent surveillance, automation tooling, and scalable full-stack products. I like owning the whole lifecycle — understanding the problem, designing the system, building it, deploying it, and then improving it once it is carrying real traffic.',
  'The approach is simple: understand the business problem first, then engineer an AI solution that delivers measurable value.',
]

const FOCUS_AREAS = [
  'Generative AI',
  'AI agents',
  'LLM applications',
  'AI SaaS platforms',
  'OCR systems',
  'Intelligent surveillance',
  'Automation tooling',
  'Full-stack products',
]

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="I build AI products, not AI demos."
      description="Final-year Computer Science Engineering student, already shipping production AI — and actively open to full-time AI Engineer roles."
    >
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <Portrait />
        </div>

        <div className="lg:col-span-7">
          <div className="max-w-xl">
            {STORY.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 24)} delay={index * 0.06}>
                <p
                  className={
                    index === 0
                      ? 'text-title font-light leading-relaxed text-text'
                      : 'mt-6 text-base text-text-secondary'
                  }
                >
                  {paragraph}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <ul className="mt-10 flex max-w-xl flex-wrap gap-2">
              {FOCUS_AREAS.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-hairline px-3.5 py-2 text-caption text-text-tertiary"
                >
                  {area}
                </li>
              ))}
            </ul>
          </Reveal>

          <motion.dl
            variants={staggerParent(0.07, 0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-16 grid gap-px overflow-hidden rounded-xl bg-hairline sm:grid-cols-2"
          >
            {highlightMetrics.map((metric) => (
              <motion.div key={metric.label} variants={staggerChild} className="bg-bg p-8">
                <dd className="text-headline font-medium tracking-tight text-text tabular-nums">
                  {metric.value}
                </dd>
                <dt className="mt-2 text-sm text-text-secondary">{metric.label}</dt>
              </motion.div>
            ))}
          </motion.dl>

          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <Reveal>
              <h3 className="text-eyebrow uppercase text-text-tertiary">Recognition</h3>
              <ul className="mt-5 space-y-5">
                {achievements.map((achievement) => (
                  <li key={achievement.title}>
                    <p className="text-sm font-medium text-text">{achievement.title}</p>
                    <p className="mt-1.5 text-sm text-text-secondary">{achievement.detail}</p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.06}>
              <h3 className="text-eyebrow uppercase text-text-tertiary">Education</h3>
              <div className="mt-5">
                <p className="text-sm font-medium text-text">{education.institution}</p>
                <p className="mt-1.5 text-sm text-text-secondary">{education.qualification}</p>
                <p className="mt-1.5 font-mono text-caption tabular-nums text-text-tertiary">
                  {education.period} · {education.detail}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  )
}

/**
 * Portrait frame.
 *
 * Renders `/portrait.jpg`, and degrades to a composed placeholder if the file
 * is ever missing — a broken image icon on a portfolio is worse than no
 * photograph at all. Sized with an explicit aspect ratio so the slot never
 * shifts layout while the image decodes.
 */
function Portrait() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ['start end', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <Reveal>
      <div ref={wrapRef} className="lg:sticky lg:top-28">
        <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-bg-inset">
          <motion.div
            className="absolute inset-0 scale-110"
            style={prefersReducedMotion ? undefined : { y: imageY }}
          >
            <img
              src="/portrait.jpg"
              alt={`${site.name}, ${site.role}`}
              className="size-full object-cover"
              width={1200}
              height={1500}
              loading="lazy"
              decoding="async"
              onError={(event) => {
                event.currentTarget.style.display = 'none'
              }}
            />
            {/* Sits behind the photo. If no portrait has been supplied the
                image hides itself on error and this shows through, so the
                slot reads as a designed frame rather than a broken asset. */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 grid place-items-center"
              style={{
                background:
                  'radial-gradient(70% 60% at 30% 20%, var(--accent-soft), transparent 70%), linear-gradient(160deg, var(--bg-subtle), var(--bg-inset))',
              }}
            >
              <span className="text-display font-light tracking-tight text-text-tertiary/40">
                {site.name
                  .split(' ')
                  .map((part) => part[0])
                  .join('')}
              </span>
            </div>
          </motion.div>

          {/* Hairline frame sits above the image so the edge stays crisp. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-hairline ring-inset"
          />
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-y-6">
          <div>
            <dt className="text-eyebrow uppercase text-text-tertiary">Based in</dt>
            <dd className="mt-2 text-sm text-text">{site.location}</dd>
          </div>
          <div>
            <dt className="text-eyebrow uppercase text-text-tertiary">Status</dt>
            <dd className="mt-2 text-sm text-text">{site.availability}</dd>
          </div>
        </dl>
      </div>
    </Reveal>
  )
}
