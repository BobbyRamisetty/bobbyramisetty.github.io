import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import { Group, MathUtils } from 'three'
import { taglines } from '../content'
import Network, { Labels, Lights, type Net } from './Network'

function buildNet(): Net {
  let seed = 41
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const centres = [
    [-1.55, 1.2, 0.7],
    [1.35, 0.95, -0.9],
    [-1.3, -1.25, -0.8],
    [1.45, -1.3, 0.9],
  ] as const
  const net: Net = { nodes: [], edges: [] }
  const hubs: number[] = []

  centres.forEach(([x, y, z], group) => {
    const hub = net.nodes.length
    hubs.push(hub)
    net.nodes.push({ at: [x, y, z], size: 0.17, group })
    taglines[group]!.nodes.forEach((label, i) => {
      const angle = (i / 5) * Math.PI * 2 + 0.35 + group * 0.5
      const reach = 0.92 + random() * 0.18
      const depth = (i % 2 ? 0.55 : -0.5) + (random() - 0.5) * 0.3
      net.nodes.push({ at: [x + Math.cos(angle) * reach, y + Math.sin(angle) * reach, z + depth], size: 0.095, group, label })
      net.edges.push({ a: hub, b: net.nodes.length - 1, group })
      if (i > 0) net.edges.push({ a: net.nodes.length - 2, b: net.nodes.length - 1, group })
    })
  })
  // "End to end" links every cluster.
  for (const [a, b] of [[0, 1], [1, 3], [3, 2]] as const) net.edges.push({ a: hubs[a]!, b: hubs[b]!, group: 3 })

  const named = net.nodes.length
  for (let i = 0; i < 60; i++) {
    net.nodes.push({ at: [(random() - 0.36) * 9, (random() - 0.5) * 7, (random() - 0.6) * 7], size: 0.03, group: -1, faint: true })
    const self = net.nodes.length - 1
    const [x, y, z] = net.nodes[self]!.at
    const near = net.nodes
      .slice(0, i % 4 ? self : named)
      .map((node, index) => ({ index, d: Math.hypot(node.at[0] - x, node.at[1] - y, node.at[2] - z) }))
      .sort((p, q) => p.d - q.d)[0]!
    net.edges.push({ a: near.index, b: self, group: -1, faint: true })
  }
  return net
}

const net = buildNet()

function Rig({ children, still }: { children: React.ReactNode; still: boolean }) {
  const group = useRef<Group>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const { viewport, size } = useThree()
  const wide = size.width >= 900
  const perPixel = viewport.height / size.height
  // Wide: right of the text. Narrow: in the 330px strip below it.
  const scale = wide ? Math.min(viewport.height / 6.1, (viewport.width * 0.46) / 6) : Math.min((310 * perPixel) / 5.4, viewport.width / 6)
  const x = wide ? viewport.width * 0.235 : 0
  const y = wide ? -0.03 * viewport.height : -viewport.height / 2 + 172 * perPixel

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      pointer.current = { x: event.clientX / innerWidth - 0.5, y: event.clientY / innerHeight - 0.5 }
    }
    addEventListener('pointermove', move, { passive: true })
    return () => removeEventListener('pointermove', move)
  }, [])

  useFrame(({ clock }, delta) => {
    if (!group.current || still) return
    const t = clock.elapsedTime
    const scrolled = Math.min(scrollY / innerHeight, 1)
    const { rotation } = group.current
    rotation.y = MathUtils.damp(rotation.y, Math.sin(t * 0.22) * 0.28 + pointer.current.x * 0.75 + scrolled * 1.1, 3, delta)
    rotation.x = MathUtils.damp(rotation.x, Math.sin(t * 0.17) * 0.08 + pointer.current.y * 0.4 + scrolled * 0.25, 3, delta)
  })

  return (
    <group position={[x, y, 0]} scale={scale}>
      <group ref={group}>{children}</group>
    </group>
  )
}

type Props = { active: number; still: boolean; onReady: () => void; onLost: () => void }

export default function HeroScene({ active, still, onReady, onLost }: Props) {
  const wrapper = useRef<HTMLDivElement>(null)
  const labels = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry!.isIntersecting))
    observer.observe(wrapper.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={wrapper} aria-hidden="true" className="absolute inset-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 14], fov: 32 }}
        frameloop={visible && !still ? 'always' : 'demand'}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        onCreated={({ gl }) => gl.domElement.addEventListener('webglcontextlost', onLost)}
        style={{ pointerEvents: 'none' }}
      >
        <Lights />
        <Rig still={still}>
          <Network net={net} active={active} still={still} labels={labels} onReady={onReady} />
        </Rig>
      </Canvas>
      <Labels net={net} ref={labels} />
    </div>
  )
}
