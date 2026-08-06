import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { CapabilityPipeline } from '@/components/ui/ArchitectureDiagram'
import { GithubIcon } from '@/components/ui/BrandIcons'
import { projects } from '@/data/projects'
import { cn } from '@/lib/cn'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import type { Project } from '@/types/content'

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title="Products, not prototypes."
      description="Each of these started with a business problem and ended as a system somebody uses."
    >
      <div className="space-y-8 lg:space-y-12">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </Section>
  )
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  })
  // A small counter-drift on the visual panel: the card reads as two planes
  // moving at slightly different rates rather than one flat block.
  const panelY = useTransform(scrollYProgress, [0, 1], ['4%', '-4%'])

  return (
    <Reveal delay={0.04}>
      <motion.article
        ref={cardRef}
        // Lift on hover: a raised shadow and a hairline that firms up. No
        // scale on the card itself — scaling a large surface reads as cheap.
        whileHover={prefersReducedMotion ? undefined : { y: -6 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'group relative overflow-hidden rounded-2xl border border-hairline bg-bg-elevated',
          'shadow-soft-sm transition-[box-shadow,border-color] duration-400',
          'hover:border-hairline-strong hover:shadow-soft-lg',
        )}
      >
        <div className="grid lg:grid-cols-12">
          {/* Capabilities panel — the honest "screenshot" for a system whose
              interesting part is what it does, not what it looks like. */}
          <div className="relative order-last overflow-hidden border-t border-hairline bg-bg-subtle lg:col-span-5 lg:border-t-0 lg:border-l">
            <motion.div
              className="p-8 md:p-10 lg:sticky lg:top-28 lg:p-12"
              style={prefersReducedMotion ? undefined : { y: panelY }}
            >
              <p className="mb-8 text-eyebrow uppercase text-text-tertiary">What it does</p>
              <CapabilityPipeline items={project.capabilities} />
            </motion.div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(60% 60% at 50% 50%, var(--accent-soft), transparent 72%)',
              }}
            />
          </div>

          <div className="p-8 md:p-12 lg:col-span-7 lg:p-14">
            <div className="flex items-baseline gap-4">
              <span className="font-mono text-caption tabular-nums text-text-tertiary">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-caption text-text-tertiary">{project.category}</span>
            </div>

            <h3 className="mt-5 text-headline font-medium tracking-tight text-text">
              <Link
                to={`/projects/${project.slug}`}
                className="rounded-sm outline-offset-4 before:absolute before:inset-0 before:content-['']"
              >
                {project.title}
              </Link>
            </h3>
            <p className="mt-3 text-lead font-light text-text-secondary">{project.tagline}</p>

            <dl className="mt-10 space-y-6">
              <Facet term="Problem" description={project.problem} />
              <Facet term="Solution" description={project.solution} accent />
            </dl>

            {/* Rendered only when real measurements exist. */}
            {project.metrics && project.metrics.length > 0 && (
              <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-hairline sm:grid-cols-4">
                {project.metrics.map((metric) => (
                  <li key={metric.label} className="bg-bg-elevated px-4 py-5">
                    <p className="text-title font-medium tracking-tight text-text tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-1.5 text-caption text-text-tertiary">{metric.label}</p>
                  </li>
                ))}
              </ul>
            )}

            <ul className="mt-10 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full bg-bg-inset px-3 py-1.5 text-caption text-text-tertiary"
                >
                  {tech}
                </li>
              ))}
            </ul>

            {/* Sits above the card-wide link overlay so each control is
                separately clickable. */}
            <div className="relative z-10 mt-10 flex flex-wrap items-center gap-3">
              <Button as="link" to={`/projects/${project.slug}`} size="sm">
                Read more
                <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
              </Button>
              {project.links.demo && (
                <Button
                  as="a"
                  href={project.links.demo}
                  size="sm"
                  variant="secondary"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Live demo
                  <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                </Button>
              )}
              {project.links.github && (
                <Button
                  as="a"
                  href={project.links.github}
                  size="sm"
                  variant="ghost"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <GithubIcon size={15} />
                  GitHub
                </Button>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </Reveal>
  )
}

function Facet({
  term,
  description,
  accent = false,
}: {
  term: string
  description: string
  accent?: boolean
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-[7rem_1fr] sm:gap-6">
      <dt className="text-eyebrow uppercase text-text-tertiary">{term}</dt>
      <dd className={cn('text-sm', accent ? 'text-text' : 'text-text-secondary')}>
        {description}
      </dd>
    </div>
  )
}
