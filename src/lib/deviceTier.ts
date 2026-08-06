export type DeviceTier = 'none' | 'low' | 'high'

export interface DeviceCapability {
  /** `none` → render the static fallback instead of a canvas. */
  tier: DeviceTier
  /** Clamp for `dpr` — high-DPI phones melt otherwise. */
  maxDpr: number
  /** Particle budget for the hero field. */
  particleCount: number
  /** Postprocessing is the first thing to drop on constrained hardware. */
  postProcessing: boolean
}

/**
 * Probes WebGL2 availability once. Creating a throwaway context is the only
 * reliable test — `'WebGL2RenderingContext' in window` is true even when the
 * browser refuses to grant a context (blocklisted GPU, too many contexts).
 */
function detectWebGL(): boolean {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2')
    if (!gl) return false
    // Free the context immediately; browsers cap concurrent contexts at ~16.
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

interface NetworkInformation {
  saveData?: boolean
}

const NO_3D: DeviceCapability = {
  tier: 'none',
  maxDpr: 1,
  particleCount: 0,
  postProcessing: false,
}

/**
 * Classifies the device once per session.
 *
 * The decisive cost here is not frame rate — it is the ~270kB (gzipped) WebGL
 * runtime the scene needs before it can draw a single pixel. That is a lot to
 * spend on a decorative background, so the bar for loading it at all is high:
 * a pointer-driven machine with cores and memory to spare. Coarse-pointer
 * devices, low-memory machines, and anyone on Data Saver get the static
 * fallback, which is a designed composition rather than a degraded one and
 * downloads nothing.
 *
 * Heuristic by necessity — there is no GPU-performance API — so it errs toward
 * the cheaper answer. A plain background on a capable machine is a far better
 * failure than a stuttering one on a phone.
 */
export function detectDeviceCapability(): DeviceCapability {
  if (!detectWebGL()) return NO_3D

  const nav = navigator as Navigator & { connection?: NetworkInformation }
  const cores = navigator.hardwareConcurrency ?? 4
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4
  const coarsePointer = window.matchMedia('(hover: none) and (pointer: coarse)').matches
  const saveData = nav.connection?.saveData === true

  if (saveData || coarsePointer || cores <= 4 || memory <= 4) return NO_3D

  // A modest desktop: run the scene, but at lower resolution and without the
  // extra postprocessing pass.
  if (cores <= 8) {
    return { tier: 'low', maxDpr: 1.5, particleCount: 300, postProcessing: false }
  }

  return { tier: 'high', maxDpr: 2, particleCount: 640, postProcessing: true }
}
