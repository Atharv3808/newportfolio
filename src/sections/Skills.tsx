import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { skillGroups } from '@/data/skills'
import { cn } from '@/lib/cn'
import { transitions } from '@/lib/motion'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import type { SkillCategory } from '@/types/content'

type Filter = SkillCategory | 'All'

const FILTERS: readonly Filter[] = ['All', ...skillGroups.map((group) => group.category)]

export function Skills() {
  const [filter, setFilter] = useState<Filter>('All')
  const prefersReducedMotion = usePrefersReducedMotion()

  const visible = useMemo(
    () => (filter === 'All' ? skillGroups : skillGroups.filter((g) => g.category === filter)),
    [filter],
  )

  return (
    <Section
      id="skills"
      tone="subtle"
      eyebrow="Toolkit"
      title="What I reach for."
      description="Grouped by what it does rather than ranked by how well I know it — a progress bar on a skill has never told anyone anything true."
      aside={
        <div role="group" aria-label="Filter skills by category" className="flex flex-wrap gap-2">
          {FILTERS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              aria-pressed={filter === option}
              className={cn(
                'relative rounded-full px-4 py-2 text-caption transition-colors duration-200',
                filter === option ? 'text-text' : 'text-text-tertiary hover:text-text-secondary',
              )}
            >
              {filter === option && (
                <motion.span
                  layoutId="skill-filter"
                  className="absolute inset-0 -z-10 rounded-full border border-hairline bg-bg-elevated"
                  transition={transitions.base}
                />
              )}
              {option}
            </button>
          ))}
        </div>
      }
    >
      <motion.div layout className="grid gap-px overflow-hidden rounded-2xl bg-hairline">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((group) => (
            <motion.div
              key={group.category}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={transitions.base}
              className="grid gap-6 bg-bg p-8 md:grid-cols-[14rem_1fr] md:gap-10 md:p-10"
            >
              <div>
                <h3 className="text-sm font-medium text-text">{group.category}</h3>
                <p className="mt-2 text-caption text-text-tertiary">{group.description}</p>
              </div>

              <ul className="flex flex-wrap gap-2.5">
                {group.skills.map((skill, index) => (
                  <motion.li
                    key={skill}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...transitions.base, delay: Math.min(index * 0.02, 0.3) }}
                  >
                    <motion.span
                      // Chips lift toward the reader on hover. Small, damped,
                      // and never rotating — this is a label, not a toy.
                      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                      transition={transitions.fast}
                      className={cn(
                        'inline-flex cursor-default items-center rounded-full border border-hairline',
                        'bg-bg-elevated px-4 py-2 text-sm text-text-secondary',
                        'transition-[color,border-color,box-shadow] duration-200',
                        'hover:border-accent/40 hover:text-text hover:shadow-soft-sm',
                      )}
                    >
                      {skill}
                    </motion.span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Reveal delay={0.1}>
        <p className="mt-8 text-caption text-text-tertiary">
          {skillGroups.reduce((total, group) => total + group.skills.length, 0)} entries across{' '}
          {skillGroups.length} categories.
        </p>
      </Reveal>
    </Section>
  )
}
