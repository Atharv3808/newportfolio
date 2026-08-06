import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { GithubIcon } from '@/components/ui/BrandIcons'
import {
  fetchGithubSummary,
  githubProfile,
  pinnedRepositories,
  type GithubSummary,
} from '@/data/github'
import { staggerChild, staggerParent, viewportOnce } from '@/lib/motion'

/**
 * Open-source section.
 *
 * There is no contribution heatmap here. GitHub only exposes contribution
 * history through its authenticated GraphQL API, which a static site cannot
 * call without shipping a token to the browser — and a heatmap generated from
 * anything else is a picture of numbers that were made up. The repositories
 * and the profile counts are real or they are absent.
 */
export function GithubActivity() {
  const [summary, setSummary] = useState<GithubSummary | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    void fetchGithubSummary(controller.signal).then(setSummary)
    return () => controller.abort()
  }, [])

  return (
    <Section
      id="github"
      tone="subtle"
      eyebrow="Open source"
      title="The work, in public."
      description="Most of what I build ends up on GitHub."
      aside={
        <Button
          as="a"
          href={githubProfile.url}
          variant="secondary"
          size="sm"
          target="_blank"
          rel="noreferrer noopener"
        >
          <GithubIcon size={15} />@{githubProfile.username}
          <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
        </Button>
      }
    >
      {/* Appears only once the live request resolves. No skeleton and no
          placeholder figures — the section reads fine without it. */}
      {summary && (
        <motion.dl
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 grid gap-px overflow-hidden rounded-2xl bg-hairline sm:grid-cols-2"
        >
          <div className="bg-bg-elevated p-8">
            <dt className="text-caption text-text-tertiary">Public repositories</dt>
            <dd className="mt-3 text-headline font-medium tracking-tight text-text tabular-nums">
              {summary.publicRepos}
            </dd>
          </div>
          <div className="bg-bg-elevated p-8">
            <dt className="text-caption text-text-tertiary">Followers</dt>
            <dd className="mt-3 text-headline font-medium tracking-tight text-text tabular-nums">
              {summary.followers}
            </dd>
          </div>
        </motion.dl>
      )}

      <motion.ul
        variants={staggerParent(0.07)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="grid gap-4 md:grid-cols-3"
      >
        {pinnedRepositories.map((repo) => (
          <motion.li key={repo.name} variants={staggerChild}>
            <a
              // Falls back to the profile until the repository slugs are
              // confirmed — better than a link that 404s.
              href={repo.href ?? githubProfile.url}
              target="_blank"
              rel="noreferrer noopener"
              className="group flex h-full flex-col rounded-xl border border-hairline bg-bg-elevated p-7 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-hairline-strong hover:shadow-soft-md"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-sm font-medium text-text">{repo.name}</h3>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-text-tertiary transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </div>
              <p className="mt-3 grow text-sm text-text-secondary">{repo.description}</p>
              <p className="mt-6 flex items-center gap-2 text-caption text-text-tertiary">
                <span aria-hidden="true" className="size-2 rounded-full bg-accent" />
                {repo.language}
              </p>
            </a>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  )
}
