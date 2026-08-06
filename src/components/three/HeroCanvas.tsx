import { Environment, Lightformer } from '@react-three/drei'
import { Bloom, EffectComposer } from '@react-three/postprocessing'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense, useRef } from 'react'
import * as THREE from 'three'
import { AICore } from '@/components/three/AICore'
import { ParticleField } from '@/components/three/ParticleField'
import { useCanvasActive } from '@/hooks/useCanvasActive'
import { useDevice } from '@/context/DeviceProvider'
import { useTheme } from '@/context/ThemeProvider'

/** Palette per theme — the scene has to work on white as well as near-black. */
const SCENE_COLORS = {
  dark: { energy: '#818cf8', shell: '#c7d2fe', particles: '#a5b4fc', key: '#ffffff' },
  light: { energy: '#4f46e5', shell: '#e0e7ff', particles: '#6366f1', key: '#ffffff' },
} as const

type SceneColors = (typeof SCENE_COLORS)[keyof typeof SCENE_COLORS]

/**
 * Hero background scene.
 *
 * Purely decorative: it carries nothing that is not also in the DOM, so it is
 * `aria-hidden` and its absence costs the visitor nothing. Without WebGL, on
 * low-power hardware, or under `prefers-reduced-motion`, the canvas is never
 * mounted — the CSS ambience below renders on its own as the fallback.
 */
export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)
  const active = useCanvasActive(containerRef)
  const { disable3D, maxDpr, particleCount, postProcessing, tier } = useDevice()
  const { theme } = useTheme()

  const colors = SCENE_COLORS[theme]

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <AmbientWash />

      {!disable3D && (
        <Canvas
          // Pausing the loop off-screen and on a backgrounded tab is the single
          // biggest power win in the scene.
          frameloop={active ? 'always' : 'never'}
          dpr={[1, maxDpr]}
          camera={{ position: [0, 0, 6.4], fov: 34, near: 0.1, far: 40 }}
          gl={{
            antialias: tier === 'high',
            alpha: true,
            powerPreference: 'high-performance',
            preserveDrawingBuffer: false,
          }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping
            gl.toneMappingExposure = 1.05
          }}
        >
          <Suspense fallback={null}>
            <Scene
              colors={colors}
              particleCount={particleCount}
              highQuality={tier === 'high'}
              postProcessing={postProcessing}
            />
          </Suspense>
        </Canvas>
      )}

      <CopyScrim />
    </div>
  )
}

/**
 * Keeps the headline readable over the scene.
 *
 * The core is placed in the empty half of the layout, but it drifts and the
 * page reflows, so legibility cannot rest on geometry alone. This fades the
 * background back to solid behind the text column — horizontally on wide
 * screens where the copy sits on the left, vertically on narrow ones where
 * the core sits above it.
 */
function CopyScrim() {
  return (
    <>
      <div
        className="absolute inset-0 hidden lg:block"
        style={{
          background:
            'linear-gradient(100deg, var(--bg) 0%, color-mix(in srgb, var(--bg) 88%, transparent) 30%, transparent 58%)',
        }}
      />
      <div
        className="absolute inset-0 lg:hidden"
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, color-mix(in srgb, var(--bg) 76%, transparent) 24%, var(--bg) 50%)',
        }}
      />
    </>
  )
}

interface SceneProps {
  colors: SceneColors
  particleCount: number
  highQuality: boolean
  postProcessing: boolean
}

function Scene({ colors, particleCount, highQuality, postProcessing }: SceneProps) {
  return (
    <>
      {/* Studio key / fill / core glow. */}
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 3]} intensity={1.5} color={colors.key} />
      <directionalLight position={[-5, -2, -3]} intensity={0.45} color={colors.shell} />
      <pointLight position={[0, 0, 0]} intensity={1.1} distance={5} color={colors.energy} />

      <StudioEnvironment colors={colors} />
      <CameraParallax />

      <AICore energyColor={colors.energy} shellColor={colors.shell} highQuality={highQuality} />

      {particleCount > 0 && (
        <ParticleField count={particleCount} color={colors.particles} opacity={0.5} />
      )}

      {postProcessing && (
        <EffectComposer enableNormalPass={false} multisampling={0}>
          {/* One restrained bloom. Anything stronger turns the glass into neon. */}
          <Bloom
            intensity={0.26}
            luminanceThreshold={0.72}
            luminanceSmoothing={0.24}
            mipmapBlur
            radius={0.72}
          />
        </EffectComposer>
      )}
    </>
  )
}

/**
 * Reflections for the glass, built from lightformers instead of a preset.
 *
 * `<Environment preset="…">` fetches an HDRI from a public CDN at runtime —
 * an extra megabyte and a third-party request on the critical path. Four
 * emissive planes rendered to a small cube map give the shell the soft studio
 * highlights it needs with no network cost at all.
 */
function StudioEnvironment({ colors }: { colors: SceneColors }) {
  return (
    <Environment resolution={128} frames={1}>
      {/* Broad overhead softbox — the primary highlight along the top edge. */}
      <Lightformer
        form="rect"
        intensity={2.4}
        position={[0, 4, 2]}
        rotation={[-Math.PI / 2.2, 0, 0]}
        scale={[8, 5, 1]}
        color={colors.key}
      />
      {/* Cool rim from behind-left, which is what separates the sphere from
          the background on the dark theme. */}
      <Lightformer
        form="rect"
        intensity={1.4}
        position={[-4, 1, -3]}
        rotation={[0, Math.PI / 2.6, 0]}
        scale={[5, 4, 1]}
        color={colors.shell}
      />
      {/* Warm-side fill, low intensity, to keep the shadow side from dying. */}
      <Lightformer
        form="rect"
        intensity={0.8}
        position={[4, -1, 2]}
        rotation={[0, -Math.PI / 3, 0]}
        scale={[4, 3, 1]}
        color={colors.key}
      />
      {/* Accent glow underneath, picked up as a faint colour cast in the glass. */}
      <Lightformer
        form="circle"
        intensity={1.1}
        position={[0, -3, 1]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={3}
        color={colors.energy}
      />
    </Environment>
  )
}

/**
 * Eases the camera toward the pointer and away from the scroll position.
 *
 * Damped rather than followed directly, so the camera feels like it has mass.
 * The scroll term lifts and retreats as the page moves on, handing the hero
 * off to the next section rather than simply leaving it behind.
 */
function CameraParallax() {
  const { camera, pointer } = useThree()
  const target = useRef(new THREE.Vector3(0, 0, 6.4))

  useFrame((_, delta) => {
    const step = Math.min(delta, 0.05)
    const scrolled = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1)

    target.current.set(pointer.x * 0.55, pointer.y * 0.35 + scrolled * 0.9, 6.4 + scrolled * 2.2)

    // Exponential smoothing normalised to frame time, so damping is identical
    // at 60Hz and 120Hz.
    const lambda = 1 - Math.exp(-3.2 * step)
    camera.position.lerp(target.current, lambda)
    camera.lookAt(0, scrolled * 0.35, 0)
  })

  return null
}

/**
 * CSS-only ambience behind the canvas — and the entire visual when the canvas
 * cannot run.
 */
function AmbientWash() {
  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 48% at 72% 46%, var(--accent-soft) 0%, transparent 72%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-1/3"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--bg) 94%)' }}
      />
    </>
  )
}
