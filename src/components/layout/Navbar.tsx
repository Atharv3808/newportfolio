import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { cn } from '@/lib/cn'
import { transitions } from '@/lib/motion'
import { navLinks, site } from '@/data/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useSmoothScroll } from '@/context/ScrollProvider'
import { useSound } from '@/context/SoundProvider'
import { usePrefersReducedTransparency } from '@/hooks/useMediaQuery'
import { SoundToggle, ThemeToggle } from '@/components/ui/IconToggle'
import { Button } from '@/components/ui/Button'

const SECTION_IDS = navLinks.map((link) => link.target)

/** Scroll distance after which the bar takes on its solid, blurred state. */
const CONDENSE_AT = 24

export function Navbar() {
  const [condensed, setCondensed] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuId = useId()
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  const { scrollY } = useScroll()
  const { scrollTo, setLocked } = useSmoothScroll()
  const { play } = useSound()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const reducedTransparency = usePrefersReducedTransparency()

  const isHome = pathname === '/'
  const activeSection = useActiveSection(isHome ? SECTION_IDS : [])

  // Driven off the motion value rather than a scroll listener, so the read
  // happens on Framer's rAF tick instead of once per scroll event.
  useMotionValueEvent(scrollY, 'change', (value) => {
    setCondensed(value > CONDENSE_AT)
  })

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  // The menu is a full-screen overlay; the page behind it must not scroll.
  useEffect(() => {
    setLocked(menuOpen)
    return () => setLocked(false)
  }, [menuOpen, setLocked])

  // Escape closes the menu and returns focus to the control that opened it.
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const goToSection = useCallback(
    (target: string) => {
      play('click')
      setMenuOpen(false)

      // Lift the scroll lock *synchronously* rather than leaving it to the
      // effect that watches `menuOpen`. State updates are async, so on the
      // mobile menu the lock would still be on when `scrollTo` ran — Lenis is
      // stopped at that point and silently discards the request, which is why
      // tapping a menu item did nothing at all.
      setLocked(false)

      if (isHome) {
        scrollTo(target)
        return
      }

      // Coming from a case study. Navigating and scrolling in the same tick
      // cannot work: the section is not mounted yet, and ScrollRestoration
      // resets to the top on a pathname change. Handing the target over as a
      // hash lets ScrollRestoration own it — it skips its reset when a hash is
      // present and scrolls there once the route has laid out.
      void navigate(`/#${target}`)
    },
    [isHome, navigate, play, scrollTo, setLocked],
  )

  return (
    <>
      {/* Bypass block — the first stop for keyboard and screen-reader users. */}
      <a
        href="#main"
        className={cn(
          'sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:left-6',
          'focus-visible:top-6 focus-visible:z-100 focus-visible:rounded-full',
          'focus-visible:bg-accent focus-visible:px-5 focus-visible:py-3',
          'focus-visible:text-sm focus-visible:font-medium focus-visible:text-accent-contrast',
        )}
      >
        Skip to content
      </a>

      <motion.header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter]',
          'duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
          condensed || menuOpen
            ? cn(
                'border-b border-hairline',
                // Reduced-transparency users get an opaque bar instead of the
                // frosted one; the blur is decorative, the legibility is not.
                reducedTransparency
                  ? 'bg-bg'
                  : 'bg-bg/72 backdrop-blur-xl backdrop-saturate-150',
              )
            : 'border-b border-transparent bg-transparent',
        )}
      >
        <nav aria-label="Primary" className="shell flex h-20 items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => {
              play('click')
              closeMenu()
              if (isHome) scrollTo(0)
              else void navigate('/')
            }}
            className="group flex items-center gap-3 rounded-full text-left"
            aria-label={`${site.name} — back to top`}
          >
            <span
              aria-hidden="true"
              className="relative grid size-8 shrink-0 place-items-center"
            >
              <span className="absolute inset-0 rounded-full border border-hairline-strong transition-colors duration-300 group-hover:border-accent" />
              <span className="size-2 rounded-full bg-accent transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-125" />
            </span>
            <span className="hidden text-sm font-medium tracking-tight text-text sm:block">
              {site.name}
            </span>
          </button>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = isHome && activeSection === link.target
              return (
                <li key={link.target}>
                  <button
                    type="button"
                    onClick={() => goToSection(link.target)}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative rounded-full px-4 py-2 text-sm transition-colors duration-200',
                      isActive ? 'text-text' : 'text-text-secondary hover:text-text',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-accent-soft"
                        transition={transitions.base}
                      />
                    )}
                    {link.label}
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-1">
            <SoundToggle />
            <ThemeToggle />
            <Button
              as="a"
              href={site.resumeHref}
              size="sm"
              variant="secondary"
              className="ml-2 hidden md:inline-flex"
              download
            >
              Resume
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </Button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => {
                play(menuOpen ? 'close' : 'open')
                setMenuOpen((open) => !open)
              }}
              aria-expanded={menuOpen}
              aria-controls={menuId}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="ml-1 grid size-11 place-items-center rounded-full text-text-secondary transition-colors hover:bg-accent-soft hover:text-text lg:hidden"
            >
              {menuOpen ? <X size={20} strokeWidth={1.75} /> : <Menu size={20} strokeWidth={1.75} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <MobileMenu
            id={menuId}
            activeSection={activeSection}
            onNavigate={goToSection}
            onClose={closeMenu}
          />
        )}
      </AnimatePresence>
    </>
  )
}

interface MobileMenuProps {
  id: string
  activeSection: string | null
  onNavigate: (target: string) => void
  onClose: () => void
}

function MobileMenu({ id, activeSection, onNavigate, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)

  // Move focus into the panel on open so the next Tab lands on a menu item
  // rather than continuing through the page behind it.
  useEffect(() => {
    panelRef.current?.focus()
  }, [])

  return (
    <motion.div
      id={id}
      ref={panelRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={transitions.base}
      className="fixed inset-0 top-20 z-40 bg-bg lg:hidden"
    >
      <div className="shell flex h-full flex-col justify-between pt-10 pb-12">
        <ul className="space-y-1">
          {navLinks.map((link, index) => (
            <motion.li
              key={link.target}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...transitions.slow, delay: 0.04 * index }}
            >
              <button
                type="button"
                onClick={() => onNavigate(link.target)}
                className={cn(
                  'flex w-full items-baseline justify-between border-b border-hairline py-5 text-title',
                  activeSection === link.target ? 'text-text' : 'text-text-secondary',
                )}
              >
                {link.label}
                <span aria-hidden="true" className="text-caption text-text-tertiary">
                  0{index + 1}
                </span>
              </button>
            </motion.li>
          ))}
        </ul>

        <div className="flex flex-col gap-4">
          <Button as="a" href={site.resumeHref} size="lg" download onClick={onClose}>
            Download resume
            <ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" />
          </Button>
          <p className="text-caption text-text-tertiary">{site.location}</p>
        </div>
      </div>
    </motion.div>
  )
}
