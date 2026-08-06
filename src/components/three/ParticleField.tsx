import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

interface ParticleFieldProps {
  count: number
  color: string
  /** Radius of the spherical shell the particles occupy. */
  radius?: number
  opacity?: number
}

/**
 * Ambient dust around the core.
 *
 * One draw call: positions and per-point phase live in buffer attributes and
 * the drift is computed in the vertex shader, so animating several hundred
 * particles costs one uniform update per frame rather than a CPU loop.
 */
export function ParticleField({
  count,
  color,
  radius = 4.2,
  opacity = 0.55,
}: ParticleFieldProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null)

  const { positions, phases, scales } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const phases = new Float32Array(count)
    const scales = new Float32Array(count)

    for (let i = 0; i < count; i += 1) {
      // Rejection-free spherical shell sampling — uniform on the sphere, with
      // a cube-root radial bias so density does not pile up at the centre.
      const theta = Math.random() * Math.PI * 2
      const u = Math.random() * 2 - 1
      const r = radius * (0.45 + 0.55 * Math.cbrt(Math.random()))
      const sinPhi = Math.sqrt(1 - u * u)

      positions[i * 3] = r * sinPhi * Math.cos(theta)
      positions[i * 3 + 1] = r * sinPhi * Math.sin(theta) * 0.7
      positions[i * 3 + 2] = r * u

      phases[i] = Math.random() * Math.PI * 2
      scales[i] = 0.5 + Math.random() * 0.9
    }

    return { positions, phases, scales }
  }, [count, radius])

  // Built once. Colour and opacity are pushed in `useFrame` instead of being
  // dependencies, because rebuilding the uniform object on a theme change
  // would recompile the shader program.
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('#ffffff') },
      uOpacity: { value: 1 },
      uSize: { value: 9 },
    }),
    [],
  )

  useFrame((state) => {
    const material = materialRef.current
    if (!material) return
    material.uniforms.uTime!.value = state.clock.elapsedTime
    material.uniforms.uColor!.value.set(color)
    material.uniforms.uOpacity!.value = opacity
  })

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
      />
    </points>
  )
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uSize;

  attribute float aPhase;
  attribute float aScale;

  varying float vFade;

  void main() {
    vec3 pos = position;

    // Slow, uncorrelated drift — each particle has its own phase so the field
    // never pulses in unison.
    pos.x += sin(uTime * 0.12 + aPhase) * 0.18;
    pos.y += cos(uTime * 0.09 + aPhase * 1.7) * 0.22;
    pos.z += sin(uTime * 0.07 + aPhase * 0.6) * 0.16;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);

    // Twinkle, kept shallow so it reads as depth rather than as blinking.
    vFade = 0.55 + 0.45 * sin(uTime * 0.5 + aPhase * 2.0);

    gl_PointSize = uSize * aScale * (1.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying float vFade;

  void main() {
    // Soft radial falloff turns the square point sprite into a round dot with
    // no texture lookup.
    float d = length(gl_PointCoord - vec2(0.5));
    float alpha = smoothstep(0.5, 0.05, d);
    if (alpha < 0.01) discard;

    gl_FragColor = vec4(uColor, alpha * vFade * uOpacity);
  }
`
