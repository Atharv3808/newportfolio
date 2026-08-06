import { motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { experience } from '@/data/experience'
import { EASE_OUT_SOFT, viewportOnce } from '@/lib/motion'
import type { ExperienceEntry } from '@/types/content'

export function Experience() {
  return (
    <Section
      id="experience"
      tone="subtle"
      eyebrow="Experience"
      title="Where the work happened."
      description="Three roles across two companies, all of them ending with something deployed."
    >
      <ol className="relative">
        {/* The spine. Drawn as a scaling element rather than a border so it can
            be animated in with the first entry. */}
        <motion.div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-0 hidden w-px origin-top bg-hairline md:block"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 1.1, ease: EASE_OUT_SOFT }}
        />
        {experience.map((entry, index) => (
          <ExperienceRow key={entry.company} entry={entry} index={index} />
        ))}
      </ol>
    </Section>
  )
}

function ExperienceRow({ entry, index }: { entry: ExperienceEntry; index: number }) {
  return (
    <li className="group relative md:pl-12 lg:pl-16">
      {/* Node on the spine, aligned with the entry's top rule.
       *
       * Deliberately a direct child of the `li` rather than of the reveal
       * wrapper below: Framer Motion applies a transform to that wrapper,
       * which makes it the containing block for absolutely positioned
       * descendants — the node would then be offset by the row's own
       * padding and sit well to the right of the spine. */}
      <span
        aria-hidden="true"
        className="absolute top-12 -left-0.75 hidden size-1.75 rounded-full bg-hairline-strong transition-colors duration-300 group-hover:bg-accent md:block"
      />

      <Reveal delay={index * 0.05} as="div">
        <div
          className={
            'grid gap-8 border-t border-hairline py-12 md:grid-cols-12 md:gap-10 md:py-14 ' +
            'lg:py-16'
          }
        >
          <div className="md:col-span-4 lg:col-span-3">
            <p className="font-mono text-caption tabular-nums text-text-tertiary">
              {entry.period}
            </p>
            <h3 className="mt-3 text-title font-medium tracking-tight text-text">
              {entry.company}
            </h3>
            {entry.location && (
              <p className="mt-2 text-sm text-text-secondary">{entry.location}</p>
            )}
          </div>

          <div className="md:col-span-8 lg:col-span-9">
            <p className="text-lead font-light text-text">{entry.role}</p>
            <p className="mt-4 max-w-2xl text-base text-text-secondary">{entry.summary}</p>

            <ul className="mt-8 space-y-3">
              {entry.impact.map((item) => (
                <li key={item} className="flex gap-4 text-sm text-text-secondary">
                  <span
                    aria-hidden="true"
                    className="mt-[0.6em] size-1 shrink-0 rounded-full bg-accent"
                  />
                  <span className="max-w-2xl">{item}</span>
                </li>
              ))}
            </ul>

            <ul className="mt-8 flex flex-wrap gap-2">
              {entry.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-hairline px-3 py-1.5 text-caption text-text-tertiary transition-colors duration-200 group-hover:border-hairline-strong"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </li>
  )
}
