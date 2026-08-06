import { Float, MeshDistortMaterial } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

interface AICoreProps {
  /** Colour of the energy inside the shell. */
  energyColor: string
  /** Tint of the glass itself. */
  shellColor: string
  /** `false` drops geometry detail and the second rim pass. */
  highQuality: boolean
}

/** Below this CSS width the layout is single-column and the core moves up. */
const NARROW_BREAKPOINT = 1024

const SHELL_RADIUS = 1.28
/** Radius of the energy body as a fraction of the shell. */
const ENERGY_SCALE = 0.42

/**
 * The hero object: a glass shell with a slowly morphing energy body suspended
 * inside it, and two thin orbital rings that give the form an axis.
 *
 * Deliberately understated. It is background, not subject — the headline is
 * the subject — so it is sized and placed to occupy the empty half of the
 * layout and never to compete with type for attention.
 *
 * The glass is built from a low-opacity physical material plus an additive
 * Fresnel rim, rather than from `MeshTransmissionMaterial`. Transmission works
 * by sampling the scene behind the mesh, and this canvas is transparent so the
 * page shows through — which means there is nothing behind it to sample, and
 * the result is a black halo around a solid ball. Alpha blending composites
 * over the page correctly, costs one fewer render pass, and gives the cleaner
 * look anyway.
 */
export function AICore({ energyColor, shellColor, highQuality }: AICoreProps) {
  const spinRef = useRef<THREE.Group>(null)
  const energyRef = useRef<THREE.Mesh>(null)
  const ringsRef = useRef<THREE.Group>(null)
  const rimRef = useRef<THREE.ShaderMaterial>(null)

  const { viewport, size } = useThree()

  // Sized and placed from the visible frustum rather than from fixed numbers,
  // so the composition holds from a 390px phone to an ultrawide display.
  const narrow = size.width < NARROW_BREAKPOINT
  const scale = narrow
    ? THREE.MathUtils.clamp(viewport.width * 0.2, 0.26, 0.44)
    : THREE.MathUtils.clamp(viewport.width * 0.095, 0.42, 0.66)
  const offsetX = narrow ? viewport.width * 0.14 : viewport.width * 0.245
  const offsetY = narrow ? viewport.height * 0.3 : viewport.height * 0.04

  const segments = highQuality ? 96 : 48

  const rimUniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color('#ffffff') },
      uPower: { value: 3.6 },
      uIntensity: { value: 0.6 },
    }),
    [],
  )

  useFrame((state, delta) => {
    // Frame-rate independent: a 120Hz display must not spin twice as fast.
    const step = Math.min(delta, 0.05)

    if (spinRef.current) spinRef.current.rotation.y += step * 0.1
    if (energyRef.current) {
      energyRef.current.rotation.x += step * 0.18
      energyRef.current.rotation.z -= step * 0.12
      // A shallow breath, under 4%, so it never reads as pulsing. Multiplied
      // by the base scale — `setScalar(breath)` alone would overwrite it and
      // inflate the core until it filled the shell.
      const breath = 1 + Math.sin(state.clock.elapsedTime * 0.55) * 0.03
      energyRef.current.scale.setScalar(ENERGY_SCALE * breath)
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.x += step * 0.06
      ringsRef.current.rotation.y -= step * 0.04
    }
    // Pushed per-frame rather than as a dependency, so a theme change does not
    // recompile the shader program.
    if (rimRef.current) rimRef.current.uniforms.uColor!.value.set(shellColor)
  })

  return (
    <group position={[offsetX, offsetY, 0]} scale={scale}>
      <Float speed={1} rotationIntensity={0.12} floatIntensity={0.35} floatingRange={[-0.12, 0.12]}>
        <group ref={spinRef}>
          {/* Energy body — small and dim, so the shell reads as mostly empty
              glass rather than as a coloured ball. */}
          <mesh ref={energyRef} scale={ENERGY_SCALE} renderOrder={0}>
            <icosahedronGeometry args={[1, highQuality ? 10 : 5]} />
            <MeshDistortMaterial
              color={energyColor}
              emissive={energyColor}
              emissiveIntensity={0.35}
              roughness={0.34}
              metalness={0.05}
              distort={0.3}
              speed={1.2}
            />
          </mesh>

          {/* Faint lattice just inside the shell: it catches the light as the
              group turns and gives the glass something to describe. */}
          <mesh scale={0.88} renderOrder={1}>
            <icosahedronGeometry args={[1, 2]} />
            <meshBasicMaterial
              color={energyColor}
              wireframe
              transparent
              opacity={0.14}
              depthWrite={false}
            />
          </mesh>

          {/* Glass shell — body. */}
          <mesh renderOrder={2}>
            <sphereGeometry args={[SHELL_RADIUS, segments, segments]} />
            <meshPhysicalMaterial
              color={shellColor}
              transparent
              opacity={0.12}
              roughness={0.04}
              metalness={0}
              clearcoat={1}
              clearcoatRoughness={0.03}
              envMapIntensity={1.8}
              // Without this the shell would occlude the core behind it.
              depthWrite={false}
            />
          </mesh>

          {/* Glass shell — Fresnel rim. Grazing angles get the highlight, which
              is what makes a transparent sphere read as a solid object. */}
          {highQuality && (
            <mesh scale={1.002} renderOrder={3}>
              <sphereGeometry args={[SHELL_RADIUS, 64, 64]} />
              <shaderMaterial
                ref={rimRef}
                uniforms={rimUniforms}
                transparent
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                vertexShader={RIM_VERTEX_SHADER}
                fragmentShader={RIM_FRAGMENT_SHADER}
              />
            </mesh>
          )}

          {/* Orbital rings — structure, not decoration. */}
          <group ref={ringsRef} renderOrder={4}>
            <mesh rotation={[Math.PI / 2.6, 0, 0]}>
              <torusGeometry args={[1.66, 0.0035, 8, 160]} />
              <meshBasicMaterial color={energyColor} transparent opacity={0.35} depthWrite={false} />
            </mesh>
            <mesh rotation={[Math.PI / 1.7, Math.PI / 5, 0]}>
              <torusGeometry args={[1.95, 0.0028, 8, 160]} />
              <meshBasicMaterial color={energyColor} transparent opacity={0.2} depthWrite={false} />
            </mesh>
          </group>
        </group>
      </Float>
    </group>
  )
}

const RIM_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPosition.xyz);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const RIM_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uPower;
  uniform float uIntensity;

  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float facing = clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0);
    float fresnel = pow(1.0 - facing, uPower);
    gl_FragColor = vec4(uColor, fresnel * uIntensity);
  }
`
