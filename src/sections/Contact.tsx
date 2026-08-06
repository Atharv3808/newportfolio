import { ArrowUpRight } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { DeferUntilNear } from '@/components/ui/DeferUntilNear'
import { CONTACT_FORM_MIN_HEIGHT } from '@/components/ui/ContactForm'
import { site, socialLinks } from '@/data/site'
import { cn } from '@/lib/cn'

// React Hook Form and Zod are ~29kB gzipped and used nowhere else on the page.
// Lazy alone is not enough — the component would still be in the tree on first
// render — so the mount is also gated on approach by `DeferUntilNear`.
const ContactForm = lazy(() =>
  import('@/components/ui/ContactForm').then((m) => ({ default: m.ContactForm })),
)

export function Contact() {
  return (
    <Section id="contact" className="overflow-hidden">
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="text-eyebrow uppercase text-text-tertiary">Contact</p>
            <h2
              id="contact-heading"
              className="mt-6 text-display font-medium tracking-tight text-text"
            >
              Let’s build
              <br />
              <span className="text-accent">something real.</span>
            </h2>
            <p className="mt-8 max-w-md text-lead text-text-secondary">
              If you’re hiring engineers who can take AI products from idea to architecture
              to production, I’d love to connect.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-12 space-y-6 border-t border-hairline pt-10">
              <div>
                <dt className="text-eyebrow uppercase text-text-tertiary">Email</dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${site.email}`}
                    className="text-base text-text underline decoration-hairline-strong underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-eyebrow uppercase text-text-tertiary">Location</dt>
                <dd className="mt-2 text-base text-text-secondary">{site.location}</dd>
              </div>
              <div>
                <dt className="text-eyebrow uppercase text-text-tertiary">Status</dt>
                <dd className="mt-2 text-base text-text-secondary">{site.availability}</dd>
              </div>
              <div>
                <dt className="text-eyebrow uppercase text-text-tertiary">Elsewhere</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {socialLinks.map((link) => {
                    const isExternal = link.href.startsWith('http')
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noreferrer noopener' : undefined}
                        className="inline-flex items-center gap-2 rounded-full border border-hairline px-4 py-2.5 text-sm text-text-secondary transition-[color,border-color] duration-200 hover:border-hairline-strong hover:text-text"
                      >
                        <link.icon size={15} aria-hidden="true" />
                        {link.label}
                        <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                      </a>
                    )
                  })}
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.08}>
            <DeferUntilNear placeholder={<FormSkeleton />}>
              <Suspense fallback={<FormSkeleton />}>
                <ContactForm />
              </Suspense>
            </DeferUntilNear>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}

/**
 * Occupies exactly the form's footprint while its chunk loads. Unstyled beyond
 * the card itself — a shimmering skeleton for something that resolves in a few
 * hundred milliseconds draws more attention than the wait deserves.
 */
function FormSkeleton() {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'rounded-2xl border border-hairline bg-bg-elevated shadow-soft-sm',
        CONTACT_FORM_MIN_HEIGHT,
      )}
    />
  )
}
