import { createContext, use, useMemo, type ReactNode } from 'react'
import { detectDeviceCapability, type DeviceCapability } from '@/lib/deviceTier'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'

interface DeviceContextValue extends DeviceCapability {
  /** True when 3D should not render at all — no WebGL, or motion is reduced. */
  disable3D: boolean
  prefersReducedMotion: boolean
}

const DeviceContext = createContext<DeviceContextValue | null>(null)

export function DeviceProvider({ children }: { children: ReactNode }) {
  const prefersReducedMotion = usePrefersReducedMotion()

  // Capability probing touches the GPU and is stable for the session, so it
  // runs exactly once rather than on every render.
  const capability = useMemo(detectDeviceCapability, [])

  const value = useMemo<DeviceContextValue>(
    () => ({
      ...capability,
      prefersReducedMotion,
      disable3D: capability.tier === 'none' || prefersReducedMotion,
    }),
    [capability, prefersReducedMotion],
  )

  return <DeviceContext value={value}>{children}</DeviceContext>
}

export function useDevice(): DeviceContextValue {
  const ctx = use(DeviceContext)
  if (!ctx) throw new Error('useDevice must be used within <DeviceProvider>')
  return ctx
}
