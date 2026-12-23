import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef, useState, type PointerEvent, type RefObject } from 'react'
import { Group, MathUtils } from 'three'
import Network, { Labels, Lights, type Net } from './Network'

// Accounts A to D form a cycle (group 0). The rest is ordinary traffic (group 1).
const money: Net = {
  nodes: [
    { at: [-1.7, 0.1, 0.6], size: 0.25, group: 0, label: 'Account A' },
    { at: [-0.3, 1.35, -0.7], size: 0.25, group: 0, label: 'B' },
    { at: [1.35, 0.45, 0.8], size: 0.25, group: 0, label: 'C' },
    { at: [0.2, -1.15, -0.3], size: 0.25, group: 0, label: 'D' },
    { at: [-1.8, -1.45, -0.9], size: 0.15, group: 1 },
    { at: [2.3, -0.9, -0.8], size: 0.15, group: 1 },
    { at: [1.8, 1.65, -0.5], size: 0.15, group: 1 },
    { at: [-2.2, 1.45, -0.2], size: 0.15, group: 1 },
    { at: [0.9, -1.75, 1], size: 0.15, group: 1 },
  ],
  edges: [
    { a: 0, b: 1, group: 0 }, { a: 1, b: 2, group: 0 }, { a: 2, b: 3, group: 0 }, { a: 3, b: 0, group: 0 },
    { a: 4, b: 0, group: 1 }, { a: 3, b: 4, group: 1 }, { a: 2, b: 5, group: 1 }, { a: 6, b: 2, group: 1 },
    { a: 1, b: 7, group: 1 }, { a: 7, b: 0, group: 1 }, { a: 3, b: 8, group: 1 }, { a: 5, b: 8, group: 1 },
  ],
}

// Face embeddings: photos of one person sit close together, and a new face links to its nearest group.
function buildFaces(): Net {
  let seed = 19
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const net: Net = { nodes: [], edges: [] }
  const people = [[-1.45, 0.75, 0.2], [1.5, 0.95, -0.6], [0.7, -1.15, 0.5]] as const
  people.forEach(([x, y, z], person) => {
    for (let i = 0; i < 16; i++) {
      const theta = random() * Math.PI * 2
      const phi = Math.acos(2 * random() - 1)
      const r = 0.25 + random() * 0.45
      net.nodes.push({
        at: [x + r * Math.sin(phi) * Math.cos(theta), y + r * Math.cos(phi), z + r * Math.sin(phi) * Math.sin(theta)],
        size: 0.075,
        group: person === 0 ? 0 : 1,
      })
    }
  })
  const face: [number, number, number] = [-0.35, -0.55, 0.9]
  net.nodes.push({ at: face, size: 0.19, group: 0, label: 'New face' })
  const self = net.nodes.length - 1
  net.nodes
    .slice(0, 16)
    .map((node, index) => ({ index, d: Math.hypot(...node.at.map((v, k) => v - face[k]!)) }))
    .sort((p, q) => p.d - q.d)
    .slice(0, 3)
    .forEach(({ index }) => net.edges.push({ a: self, b: index, group: 0 }))
  return net
}

const scenes = {
  investigation: {
    net: money,
    label: 'Rotating 3D example of accounts linked by transfers. Money moves from A to B to C to D and back to A.',
    caption: 'Example data. Money leaves account A and returns through B, C and D. Drag to turn it.',
  },
  arrivo: {
    net: buildFaces(),
    label: 'Rotating 3D example of face embeddings in three groups, one per person. A new face links to its closest group.',
    caption: 'Example data. Each group is one person’s photos, and a new face links to the closest matches. Drag to turn it.',
  },
}
export type SceneId = keyof typeof scenes

function Turntable({ children, drag }: { children: React.ReactNode; drag: RefObject<{ x: number; y: number; held: boolean }> }) {
  const group = useRef<Group>(null)
  const { viewport } = useThree()
  useFrame((_, delta) => {
    if (!group.current) return
    if (!drag.current.held) drag.current.x += delta * 0.18
    const { rotation } = group.current
    rotation.y = MathUtils.damp(rotation.y, drag.current.x, 8, delta)
    rotation.x = MathUtils.damp(rotation.x, drag.current.y, 8, delta)
  })
  return (
    <group ref={group} scale={Math.min(viewport.height / 4.7, viewport.width / 6.2)}>
      {children}
    </group>
  )
}

export default function ProjectScene({ id, onLost }: { id: SceneId; onLost: () => void }) {
  const { net, label, caption } = scenes[id]
  const wrapper = useRef<HTMLDivElement>(null)
  const labels = useRef<HTMLDivElement>(null)
  const drag = useRef({ x: 0.3, y: 0.15, held: false })
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry!.isIntersecting))
    observer.observe(wrapper.current!)
    return () => observer.disconnect()
  }, [])

  const release = () => (drag.current.held = false)
  const move = (event: PointerEvent) => {
    if (!drag.current.held) return
    drag.current.x += event.movementX * 0.01
    drag.current.y = MathUtils.clamp(drag.current.y + event.movementY * 0.008, -0.9, 0.9)
  }

  return (
    <figure>
      <div
        ref={wrapper}
        role="img"
        aria-label={label}
        className="relative h-64 cursor-grab touch-pan-y overflow-hidden rounded-xl border border-line bg-ground active:cursor-grabbing sm:h-80"
        onPointerDown={(event) => {
          drag.current.held = true
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 14], fov: 32 }}
          frameloop={visible ? 'always' : 'demand'}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', onLost)}
        >
          <Lights />
          <Turntable drag={drag}>
            <Network net={net} active={0} still={false} labels={labels} />
          </Turntable>
        </Canvas>
        <Labels net={net} ref={labels} />
      </div>
      <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>
    </figure>
  )
}
