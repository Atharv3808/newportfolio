import type { Repository } from '@/types/content'

export const githubProfile = {
  username: 'Atharv3808',
  url: 'https://github.com/Atharv3808',
} as const

/**
 * Repositories to feature.
 *
 * Names and descriptions come from the project data; star and fork counts are
 * deliberately absent rather than guessed. `GithubActivity` fetches the live
 * numbers from GitHub's public REST API at runtime and fills them in when the
 * request succeeds — so what a visitor sees is either real or nothing.
 *
 * TODO: set `href` once the repository slugs are confirmed. Until then the
 * cards link to the profile.
 */
export const pinnedRepositories: readonly Repository[] = [
  {
    name: 'Botman',
    description:
      'Full-stack AI chatbot builder with RAG-based document ingestion and deployable widgets.',
    language: 'React · Django',
  },
  {
    name: 'AI Examination Surveillance',
    description:
      'Computer-vision monitoring for facial recognition and suspicious behaviour detection during exams.',
    language: 'Python',
  },
  {
    name: 'AI OCR & Document Processing',
    description:
      'OCR pipeline for image preprocessing, text recognition, and structured data extraction.',
    language: 'Python',
  },
]

export interface GithubSummary {
  publicRepos: number
  followers: number
}

/**
 * Fetches the public profile counts.
 *
 * Unauthenticated and therefore rate-limited to 60 requests per hour per IP,
 * which is ample for a portfolio and avoids shipping a token to the browser.
 * Any failure resolves to `null`; the section then renders without the stats
 * rather than with placeholder ones.
 */
export async function fetchGithubSummary(
  signal?: AbortSignal,
): Promise<GithubSummary | null> {
  try {
    const response = await fetch(
      `https://api.github.com/users/${githubProfile.username}`,
      { signal, headers: { Accept: 'application/vnd.github+json' } },
    )
    if (!response.ok) return null

    const data: unknown = await response.json()
    if (typeof data !== 'object' || data === null) return null

    const { public_repos: publicRepos, followers } = data as Record<string, unknown>
    if (typeof publicRepos !== 'number' || typeof followers !== 'number') return null

    return { publicRepos, followers }
  } catch {
    // Includes the abort on unmount — nothing to report either way.
    return null
  }
}
