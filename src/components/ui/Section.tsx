import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Reveal } from '@/components/ui/Reveal'
import { TextReveal } from '@/components/ui/TextReveal'

interface SectionProps {
  id: string
  children: ReactNode
  className?: string
  /** Small tracked label above the heading — the section's index marker. */
  eyebrow?: string
  title?: string
  /** One or two sentences of framing under the heading. */
  description?: string
  /** Content aligned to the right of the header on wide screens. */
  aside?: ReactNode
  /** Adds the tinted background used to separate adjacent sections. */
  tone?: 'default' | 'subtle'
  /** Removes the default vertical rhythm — for full-bleed sections. */
  flush?: boolean
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-eyebrow uppercase text-text-tertiary',
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-6 bg-hairline-strong" />
      {children}
    </span>
  )
}

/**
 * Page section wrapper. Owns the vertical rhythm, the anchor target used by
 * the navbar, and the standard header composition so every section on the page
 * shares one silhouette.
 */
export function Section({
  id,
  children,
  className,
  eyebrow,
  title,
  description,
  aside,
  tone = 'default',
  flush = false,
}: SectionProps) {
  const hasHeader = Boolean(eyebrow ?? title ?? description)

  return (
    <section
      id={id}
      // `scroll-mt` keeps the anchor clear of the sticky navbar for users who
      // land via a hash URL, where Lenis' offset does not apply.
      className={cn(
        'relative scroll-mt-24',
        !flush && 'py-24 md:py-32 lg:py-40',
        tone === 'subtle' && 'bg-bg-subtle',
        className,
      )}
      aria-labelledby={title ? `${id}-heading` : undefined}
    >
      <div className="shell">
        {hasHeader && (
          <header
            className={cn(
              'mb-16 md:mb-20',
              aside && 'md:flex md:items-end md:justify-between md:gap-16',
            )}
          >
            <div className="max-w-2xl">
              {eyebrow && (
                <Reveal>
                  <Eyebrow>{eyebrow}</Eyebrow>
                </Reveal>
              )}
              {title && (
                <TextReveal
                  as="h2"
                  text={title}
                  id={`${id}-heading`}
                  className="mt-5 text-headline font-medium text-text"
                />
              )}
              {description && (
                <Reveal delay={0.1}>
                  <p className="mt-6 max-w-xl text-lead text-text-secondary">{description}</p>
                </Reveal>
              )}
            </div>
            {aside && (
              <Reveal delay={0.15} className="mt-8 shrink-0 md:mt-0">
                {aside}
              </Reveal>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
