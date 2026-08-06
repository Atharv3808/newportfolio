import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { useMemo, type ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { GithubIcon } from '@/components/ui/BrandIcons'
import {
  ArchitectureDiagram,
  ArchitectureList,
  CapabilityPipeline,
} from '@/components/ui/ArchitectureDiagram'
import { getProjectBySlug, projects } from '@/data/projects'
import { site } from '@/data/site'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import type { CaseStudySection, Project } from '@/types/content'

export function ProjectPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = slug ? getProjectBySlug(slug) : undefined

  if (!project) return <Navigate to="/404" replace />

  return <CaseStudy project={project} />
}

function CaseStudy({ project }: { project: Project }) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 })

  const structuredData = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.title,
      headline: project.tagline,
      abstract: project.solution,
      keywords: project.tech.join(', '),
      author: { '@type': 'Person', name: site.name, url: site.url },
    }),
    [project],
  )

  useDocumentMeta({
    title: `${project.title} — ${site.name}`,
    description: project.tagline,
    canonical: `${site.url}/projects/${project.slug}`,
    structuredData,
  })

  const nextProject =
    projects[(projects.findIndex((p) => p.slug === project.slug) + 1) % projects.length]

  // Only the write-up sections that actually exist. Every one of these is
  // optional on the type, so a project without long-form content gets a
  // shorter page rather than an invented one.
  const caseStudy = project.caseStudy
  const sections = [
    caseStudy?.research,
    caseStudy?.systemDesign,
    caseStudy?.challenges,
    caseStudy?.results,
  ].filter((section): section is CaseStudySection => section !== undefined)

  const hasLinks = Boolean(project.links.demo ?? project.links.github)
  const hasMetrics = Boolean(project.metrics && project.metrics.length > 0)

  return (
    <>
      <Navbar />

      {/* Reading progress. Purely ambient — `aria-hidden`, since the scrollbar
          already conveys position to anyone who needs it programmatically. */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-x-0 top-20 z-40 h-px origin-left bg-accent"
          style={{ scaleX: progress }}
        />
      )}

      <main id="main">
        <article>
          <header className="shell pt-36 pb-4 md:pt-44 md:pb-6">
            <Reveal>
              <Button as="link" to="/" variant="ghost" size="sm" className="-ml-5">
                <ArrowLeft size={15} strokeWidth={2} aria-hidden="true" />
                All work
              </Button>
            </Reveal>

            <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <Reveal delay={0.05}>
                  <p className="text-eyebrow uppercase text-text-tertiary">{project.category}</p>
                  <h1 className="mt-6 text-display font-medium tracking-tight text-text">
                    {project.title}
                  </h1>
                  <p className="mt-6 max-w-xl text-lead font-light text-text-secondary">
                    {project.tagline}
                  </p>
                </Reveal>

                {hasLinks && (
                  <Reveal delay={0.12}>
                    <div className="mt-10 flex flex-wrap gap-3">
                      {project.links.demo && (
                        <Button
                          as="a"
                          href={project.links.demo}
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
                          variant="secondary"
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          <GithubIcon size={15} />
                          Source
                        </Button>
                      )}
                    </div>
                  </Reveal>
                )}
              </div>

              <div className="lg:col-span-5">
                <Reveal delay={0.1}>
                  {hasMetrics ? (
                    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-hairline">
                      {project.metrics?.map((metric) => (
                        <div key={metric.label} className="bg-bg p-6">
                          <dd className="text-title font-medium tracking-tight text-text tabular-nums">
                            {metric.value}
                          </dd>
                          <dt className="mt-2 text-caption text-text-tertiary">{metric.label}</dt>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    // No measured outcomes for this project yet, so the slot
                    // shows the stack instead of an empty metrics grid.
                    <div className="rounded-2xl border border-hairline bg-bg-subtle p-8">
                      <p className="text-eyebrow uppercase text-text-tertiary">Built with</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-full bg-bg px-3.5 py-2 text-caption text-text-secondary"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Reveal>
              </div>
            </div>
          </header>

          {caseStudy?.overview && (
            <div className="shell">
              <Reveal>
                <p className="max-w-3xl border-t border-hairline pt-16 text-title font-light leading-relaxed text-text">
                  {caseStudy.overview}
                </p>
              </Reveal>
            </div>
          )}

          <Block heading="The problem">
            <Reveal delay={0.05}>
              <p className="max-w-3xl text-lead font-light text-text">{project.problem}</p>
              <p className="mt-8 max-w-3xl text-base text-text-secondary">{project.solution}</p>
            </Reveal>
          </Block>

          <Block heading="What it does">
            <Reveal delay={0.05}>
              <CapabilityPipeline items={project.capabilities} className="max-w-2xl" />
            </Reveal>
          </Block>

          {/* Rendered only once a project supplies real architecture data. */}
          {project.architecture && (
            <section className="shell pt-24 md:pt-32">
              <Reveal>
                <h2 className="text-eyebrow uppercase text-text-tertiary">Architecture</h2>
              </Reveal>
              <Reveal delay={0.06}>
                <div className="mt-10 hidden overflow-hidden rounded-2xl border border-hairline bg-bg-subtle p-8 md:block md:p-12">
                  <ArchitectureDiagram
                    nodes={project.architecture.nodes}
                    edges={project.architecture.edges}
                  />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <ArchitectureList nodes={project.architecture.nodes} className="mt-8 md:hidden" />
              </Reveal>
            </section>
          )}

          {sections.map((section) => (
            <Block key={section.heading} heading={section.heading}>
              {section.body.map((paragraph, paragraphIndex) => (
                <Reveal key={paragraph.slice(0, 28)} delay={0.04 * paragraphIndex}>
                  <p
                    className={
                      paragraphIndex === 0
                        ? 'max-w-3xl text-base text-text'
                        : 'mt-6 max-w-3xl text-base text-text-secondary'
                    }
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </Block>
          ))}

          <Block heading="Stack">
            <Reveal delay={0.05}>
              <ul className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-hairline px-3.5 py-2 text-caption text-text-tertiary"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </Reveal>
          </Block>

          {caseStudy?.roadmap && caseStudy.roadmap.length > 0 && (
            <Block heading="What is next">
              <Reveal delay={0.05}>
                <ol className="max-w-3xl divide-y divide-hairline border-y border-hairline">
                  {caseStudy.roadmap.map((item, index) => (
                    <li key={item} className="flex gap-6 py-5">
                      <span className="font-mono text-caption tabular-nums text-text-tertiary">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-base text-text-secondary">{item}</span>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </Block>
          )}
        </article>

        {nextProject && nextProject.slug !== project.slug && (
          <section className="mt-32 border-t border-hairline">
            <div className="shell py-16 md:py-20">
              <Reveal>
                <p className="text-eyebrow uppercase text-text-tertiary">Next project</p>
                <Link
                  to={`/projects/${nextProject.slug}`}
                  className="group mt-6 flex flex-wrap items-baseline justify-between gap-6"
                >
                  <span>
                    <span className="text-headline font-medium tracking-tight text-text transition-colors group-hover:text-accent">
                      {nextProject.title}
                    </span>
                    <span className="mt-3 block max-w-xl text-base text-text-secondary">
                      {nextProject.tagline}
                    </span>
                  </span>
                  <ArrowUpRight
                    size={28}
                    strokeWidth={1.25}
                    aria-hidden="true"
                    className="text-text-tertiary transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"
                  />
                </Link>
              </Reveal>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  )
}

/** Two-column block: a tracked label on the left, content on the right. */
function Block({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="shell pt-24 md:pt-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-3">
          <Reveal>
            <h2 className="text-eyebrow uppercase text-text-tertiary">{heading}</h2>
          </Reveal>
        </div>
        <div className="lg:col-span-9">{children}</div>
      </div>
    </section>
  )
}
