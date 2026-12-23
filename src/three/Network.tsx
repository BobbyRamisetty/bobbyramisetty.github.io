import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from 'react'
import { Color, Fog, Group, InstancedMesh, Matrix4, MeshStandardMaterial, Object3D, Quaternion, Vector3 } from 'three'

export type NetNode = { at: [number, number, number]; size: number; group: number; label?: string; faint?: boolean }
export type NetEdge = { a: number; b: number; group: number; faint?: boolean }
export type Net = { nodes: NetNode[]; edges: NetEdge[] }

const up = new Vector3(0, 1, 0)
const helper = new Object3D()
const matrix = new Matrix4()
const colour = new Color()

function themeColours() {
  const style = getComputedStyle(document.documentElement)
  // --accent and --node point at other variables; the browser resolves them here.
  const get = (name: string) => new Color(style.getPropertyValue(name).trim())
  return { accent: get('--accent'), node: get('--node'), ground: get('--ground'), raised: get('--raised') }
}

type Props = {
  net: Net
  active: number | 'all'
  still: boolean
  labels: RefObject<HTMLDivElement | null>
  background?: 'ground' | 'raised'
  onReady?: () => void
}

// Draws nodes, links and moving signals. Nodes in the active group light up in the accent colour.
export default function Network({ net, active, still, labels, background = 'ground', onReady }: Props) {
  const spheres = useRef<InstancedMesh>(null)
  const tubes = useRef<InstancedMesh>(null)
  const signals = useRef<InstancedMesh>(null)
  const root = useRef<Group>(null)
  const theme = useRef(themeColours())
  const ready = useRef(false)
  const glow = useRef<number[]>([])
  const { scene, invalidate } = useThree()

  const vectors = useMemo(() => net.nodes.map((node) => new Vector3(...node.at)), [net])
  const material = useMemo(() => new MeshStandardMaterial({ roughness: 0.38, metalness: 0.08 }), [])
  const signalEdges = useMemo(() => net.edges.filter((edge) => !edge.faint), [net])

  useEffect(() => {
    const apply = () => {
      theme.current = themeColours()
      scene.fog = new Fog(theme.current[background], 13.5, 24)
      invalidate()
    }
    apply()
    const observer = new MutationObserver(apply)
    observer.observe(document.documentElement, { attributeFilter: ['data-theme', 'data-accent'] })
    return () => observer.disconnect()
  }, [scene, background, invalidate])

  useLayoutEffect(() => invalidate(), [active, still, invalidate])
  useEffect(() => () => material.dispose(), [material])

  useFrame(({ camera, size, clock }) => {
    const { accent, node: base, [background]: ground } = theme.current
    const t = clock.elapsedTime
    const lit = (group: number) => glow.current[group] ?? 0
    const groups = new Set(net.nodes.map((node) => node.group))
    groups.forEach((group) => {
      const target = active === 'all' || active === group ? 1 : 0
      glow.current[group] = still ? target : lit(group) + (target - lit(group)) * 0.07
    })

    net.nodes.forEach((node, i) => {
      helper.position.copy(vectors[i]!)
      helper.quaternion.identity()
      helper.scale.setScalar(node.size * (1 + (node.faint ? 0 : lit(node.group) * 0.25)))
      helper.updateMatrix()
      spheres.current!.setMatrixAt(i, helper.matrix)
      colour.copy(base).lerp(ground, node.faint ? 0.55 : 0.12)
      if (!node.faint) colour.lerp(accent, lit(node.group))
      spheres.current!.setColorAt(i, colour)
    })

    net.edges.forEach((edge, i) => {
      const from = vectors[edge.a]!
      const to = vectors[edge.b]!
      const glowing = edge.faint ? 0 : lit(edge.group)
      const width = edge.faint ? 0.006 : 0.012 + glowing * 0.016
      helper.position.copy(from).add(to).multiplyScalar(0.5)
      helper.quaternion.copy(new Quaternion().setFromUnitVectors(up, to.clone().sub(from).normalize()))
      helper.scale.set(width, from.distanceTo(to), width)
      helper.updateMatrix()
      tubes.current!.setMatrixAt(i, helper.matrix)
      colour.copy(base).lerp(ground, edge.faint ? 0.72 : 0.5).lerp(accent, glowing)
      tubes.current!.setColorAt(i, colour)
    })

    signalEdges.forEach((edge, i) => {
      const progress = (t * 0.45 + i * 0.37) % 1
      helper.position.lerpVectors(vectors[edge.a]!, vectors[edge.b]!, progress)
      helper.quaternion.identity()
      helper.scale.setScalar(still ? 0 : lit(edge.group) * 0.05 * Math.sin(progress * Math.PI))
      helper.updateMatrix()
      signals.current!.setMatrixAt(i, helper.matrix)
      signals.current!.setColorAt(i, colour.copy(accent).lerp(new Color('white'), 0.45))
    })

    for (const mesh of [spheres.current!, tubes.current!, signals.current!]) {
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
    }

    // HTML labels keep the text sharp and in the site's own font.
    if (labels.current && root.current) {
      root.current.updateWorldMatrix(true, false)
      matrix.copy(root.current.matrixWorld)
      const hubs = new Map<number, number>()
      const project = (i: number) => {
        const p = vectors[i]!.clone().applyMatrix4(matrix).project(camera)
        return { x: ((p.x + 1) / 2) * size.width, y: ((1 - p.y) / 2) * size.height }
      }
      // Screen pixels per unit at the scene's centre, so labels clear the sphere they name.
      const pixels = (matrix.getMaxScaleOnAxis() * size.height * camera.projectionMatrix.elements[5]!) / (2 * camera.position.z)
      const gapFor = (node: NetNode) => node.size * 1.25 * 1.12 * pixels + 7
      let child = 0
      net.nodes.forEach((node, i) => {
        if (!hubs.has(node.group)) hubs.set(node.group, project(i).x)
        if (!node.label) return
        const element = labels.current!.children[child++] as HTMLElement | undefined
        if (!element) return
        const { x, y } = project(i)
        const width = element.offsetWidth
        const right = x >= hubs.get(node.group)!
        const gap = gapFor(node)
        const wanted = right ? x + gap : x - gap - width
        const fits = wanted >= 6 && wanted + width <= size.width - 6
        const left = fits ? wanted : Math.max(6, Math.min(size.width - width - 6, x - width / 2))
        element.style.transform = `translate(${left.toFixed(1)}px, ${(y + (fits ? -10 : gap - 2)).toFixed(1)}px)`
        element.style.opacity = lit(node.group).toFixed(2)
      })
    }

    if (!ready.current) {
      ready.current = true
      onReady?.()
    }
  })

  return (
    <group ref={root}>
      <instancedMesh ref={spheres} args={[undefined, undefined, net.nodes.length]} material={material} frustumCulled={false}>
        <sphereGeometry args={[1, 24, 16]} />
      </instancedMesh>
      <instancedMesh ref={tubes} args={[undefined, undefined, net.edges.length]} frustumCulled={false}>
        <cylinderGeometry args={[1, 1, 1, 6, 1, true]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      <instancedMesh ref={signals} args={[undefined, undefined, signalEdges.length]} frustumCulled={false}>
        <sphereGeometry args={[1, 10, 8]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
    </group>
  )
}

export function Labels({ net, ref }: { net: Net; ref: RefObject<HTMLDivElement | null> }) {
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {net.nodes
        .filter((node) => node.label)
        .map((node) => (
          <span
            key={`${node.group}-${node.label}`}
            className="absolute top-0 left-0 font-mono text-xs leading-5 font-semibold whitespace-nowrap text-ink opacity-0 will-change-transform"
          >
            {node.label}
          </span>
        ))}
    </div>
  )
}

export function Lights() {
  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[-4, 6, 8]} intensity={2.4} />
    </>
  )
}
