import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Local stand-ins for the three drei helpers this site used — Float,
 * Billboard and Text.
 *
 * drei's <Text> pulls in troika-three-text (a full SDF text engine with
 * its own font parser and worker) for about forty short labels. Keeping
 * these three helpers here lets the 3D chunk skip drei entirely; the
 * labels are canvas textures, which cost a few KB instead of ~350 KB.
 */

const FONT_STACK = '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'

interface FloatProps {
  children: ReactNode
  speed?: number
  rotationIntensity?: number
  floatIntensity?: number
}

/** Gentle idle drift — same purpose as drei's <Float>. */
export function Float({ children, speed = 1, rotationIntensity = 1, floatIntensity = 1 }: FloatProps) {
  const ref = useRef<THREE.Group>(null)
  const seed = useMemo(() => Math.random() * 100, [])

  useFrame(({ clock }) => {
    const g = ref.current
    if (!g) return
    const t = clock.elapsedTime * speed + seed
    g.position.x = Math.cos(t * 0.62) * 0.05 * floatIntensity
    g.position.y = Math.sin(t * 0.9) * 0.12 * floatIntensity
    g.position.z = Math.sin(t * 0.47) * 0.04 * floatIntensity
    g.rotation.x = Math.cos(t * 0.55) * 0.12 * rotationIntensity
    g.rotation.y = Math.sin(t * 0.72) * 0.14 * rotationIntensity
    g.rotation.z = Math.sin(t * 0.41) * 0.08 * rotationIntensity
  })

  return <group ref={ref}>{children}</group>
}

const parentQ = new THREE.Quaternion()
const cameraQ = new THREE.Quaternion()

interface BillboardProps {
  children: ReactNode
  position?: [number, number, number]
}

/** Always faces the camera, even inside rotating parents. */
export function Billboard({ children, position }: BillboardProps) {
  const ref = useRef<THREE.Group>(null)

  useFrame(({ camera }) => {
    const g = ref.current
    const parent = g?.parent
    if (!g || !parent) return
    // local = inverse(parent world) * camera world
    parent.getWorldQuaternion(parentQ).invert()
    camera.getWorldQuaternion(cameraQ)
    g.quaternion.copy(parentQ).multiply(cameraQ)
  })

  return (
    <group ref={ref} position={position}>
      {children}
    </group>
  )
}

/** Rasterise text once into a canvas texture: cheap, crisp, no font files. */
function makeTextTexture(text: string, color: string, tracking = 0) {
  const fontPx = 64
  const pad = 10
  const font = `500 ${fontPx}px ${FONT_STACK}`
  const spacing = tracking ? `${fontPx * tracking}px` : '0px'

  const measureCtx = document.createElement('canvas').getContext('2d')!
  measureCtx.font = font
  measureCtx.letterSpacing = spacing
  const width = Math.ceil(measureCtx.measureText(text).width) + pad * 2
  const height = Math.round(fontPx * 1.35)

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!
  ctx.font = font
  ctx.letterSpacing = spacing
  ctx.fillStyle = color
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, width / 2, height / 2 + 2)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.minFilter = THREE.LinearMipmapLinearFilter
  texture.magFilter = THREE.LinearFilter
  texture.anisotropy = 4
  texture.needsUpdate = true

  return { texture, aspect: width / height }
}

interface LabelProps {
  text: string
  /** plane height in world units */
  size?: number
  color?: string
  /** letter-spacing as a fraction of the font size (em) */
  tracking?: number
}

/** A camera-facing text label. */
export function Label({ text, size = 0.12, color = '#ffffff', tracking = 0 }: LabelProps) {
  const { texture, aspect } = useMemo(() => makeTextTexture(text, color, tracking), [text, color, tracking])

  useEffect(() => () => texture.dispose(), [texture])

  return (
    <mesh scale={[size * aspect, size, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  )
}
