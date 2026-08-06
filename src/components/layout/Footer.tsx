import { ArrowUp } from 'lucide-react'
import { navLinks, site, socialLinks } from '@/data/site'
import { useSmoothScroll } from '@/context/ScrollProvider'
import { useSound } from '@/context/SoundProvider'

export function Footer() {
  const { scrollTo } = useSmoothScroll()
  const { play } = useSound()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-hairline">
      <div className="shell py-16 md:py-20">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-title font-medium tracking-tight text-text">{site.name}</p>
            <p className="mt-3 max-w-xs text-sm text-text-secondary">{site.tagline}</p>
          </div>

          <nav aria-label="Footer" className="md:pt-1">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3 md:flex md:gap-8">
              {navLinks.map((link) => (
                <li key={link.target}>
                  <button
                    type="button"
                    onClick={() => {
                      play('click')
                      scrollTo(link.target)
                    }}
                    className="text-sm text-text-secondary transition-colors hover:text-text"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-8 border-t border-hairline pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-caption text-text-tertiary">
            © {year} {site.name}. Built with React, Three.js, and Tailwind.
          </p>

          <div className="flex items-center gap-1">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer noopener' : undefined}
                aria-label={link.label}
                title={link.label}
                className="grid size-11 place-items-center rounded-full text-text-tertiary transition-colors hover:bg-accent-soft hover:text-text"
              >
                <link.icon size={17} aria-hidden="true" />
              </a>
            ))}

            <button
              type="button"
              onClick={() => {
                play('click')
                scrollTo(0, 0)
              }}
              aria-label="Back to top"
              title="Back to top"
              className="ml-2 grid size-11 place-items-center rounded-full border border-hairline text-text-tertiary transition-[color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-hairline-strong hover:text-text"
            >
              <ArrowUp size={17} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
