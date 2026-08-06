import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { AudioManager, type SoundName } from '@/lib/AudioManager'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'

const STORAGE_KEY = 'portfolio.sound'

interface SoundContextValue {
  enabled: boolean
  toggleSound: () => void
  play: (name: SoundName) => void
}

const SoundContext = createContext<SoundContextValue | null>(null)

function readStoredPreference(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'on'
  } catch {
    return false
  }
}

export function SoundProvider({ children }: { children: ReactNode }) {
  // Off by default: sound is an opt-in flourish, never something a first-time
  // visitor is subjected to.
  const [enabled, setEnabled] = useState(readStoredPreference)
  const prefersReducedMotion = usePrefersReducedMotion()
  const managerRef = useRef<AudioManager | null>(null)

  if (managerRef.current === null) managerRef.current = new AudioManager()

  useEffect(() => {
    const manager = managerRef.current
    return () => manager?.dispose()
  }, [])

  const play = useCallback(
    (name: SoundName) => {
      // `prefers-reduced-motion` is the closest standard signal for "keep the
      // interface calm", and users who set it generally do not want blips.
      if (!enabled || prefersReducedMotion) return
      managerRef.current?.play(name)
    },
    [enabled, prefersReducedMotion],
  )

  const toggleSound = useCallback(() => {
    setEnabled((current) => {
      const next = !current
      try {
        localStorage.setItem(STORAGE_KEY, next ? 'on' : 'off')
      } catch {
        /* storage unavailable — preference lasts for this session only */
      }
      // Confirm the switch audibly, but only when turning it on.
      if (next) managerRef.current?.play('toggle')
      return next
    })
  }, [])

  const value = useMemo(
    () => ({ enabled, toggleSound, play }),
    [enabled, toggleSound, play],
  )

  return <SoundContext value={value}>{children}</SoundContext>
}

export function useSound(): SoundContextValue {
  const ctx = use(SoundContext)
  if (!ctx) throw new Error('useSound must be used within <SoundProvider>')
  return ctx
}
