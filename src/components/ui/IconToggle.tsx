import { AnimatePresence, motion } from 'framer-motion'
import { Moon, Sun, Volume2, VolumeX } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { transitions } from '@/lib/motion'
import { useTheme } from '@/context/ThemeProvider'
import { useSound } from '@/context/SoundProvider'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'

interface IconToggleProps {
  label: string
  pressed: boolean
  onToggle: () => void
  /** Keyed by state so the swap can cross-fade. */
  icon: ReactNode
  iconKey: string
  className?: string
}

/**
 * Shared shell for the two header switches. Uses `aria-pressed` rather than a
 * checkbox role: both controls are momentary state flips, not form inputs.
 */
function IconToggle({
  label,
  pressed,
  onToggle,
  icon,
  iconKey,
  className,
}: IconToggleProps) {
  const prefersReducedMotion = usePrefersReducedMotion()

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      className={cn(
        'relative grid size-11 place-items-center rounded-full text-text-secondary',
        'transition-colors duration-200 hover:bg-accent-soft hover:text-text',
        className,
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={iconKey}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: -35, scale: 0.7 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, rotate: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, rotate: 35, scale: 0.7 }}
          transition={transitions.fast}
          className="grid place-items-center"
        >
          {icon}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme()
  const { play } = useSound()
  const isDark = theme === 'dark'

  return (
    <IconToggle
      className={className}
      label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      pressed={isDark}
      iconKey={theme}
      icon={isDark ? <Moon size={18} strokeWidth={1.75} /> : <Sun size={18} strokeWidth={1.75} />}
      onToggle={() => {
        play('toggle')
        toggleTheme()
      }}
    />
  )
}

export function SoundToggle({ className }: { className?: string }) {
  const { enabled, toggleSound } = useSound()

  return (
    <IconToggle
      className={className}
      label={enabled ? 'Turn interface sound off' : 'Turn interface sound on'}
      pressed={enabled}
      iconKey={enabled ? 'on' : 'off'}
      icon={
        enabled ? (
          <Volume2 size={18} strokeWidth={1.75} />
        ) : (
          <VolumeX size={18} strokeWidth={1.75} />
        )
      }
      // The provider plays the confirmation tick itself, since it knows the
      // resulting state — playing here would fire before the switch flips.
      onToggle={toggleSound}
    />
  )
}
