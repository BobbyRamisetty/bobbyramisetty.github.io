import { useEffect, useRef } from 'react'
import { taglines } from '../content'

type Node = { x: number; y: number; cluster: number; label?: string; angle: number; phase: number }

// Fixed seed, so the graph has the same shape on every visit.
function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
}

function layout(width: number, height: number) {
  const random = seeded(77)
  const wide = width >= 900
  // Wide: the graph sits right of the text. Narrow: it sits below the text.
  const box = wide
    ? { x: width * 0.54, y: 76, w: width * 0.42, h: height - 110 }
    : { x: 20, y: height - 330, w: width - 40, h: 310 }
  const centres = [
    [0.26, 0.24],
    [0.69, 0.34],
    [0.26, 0.74],
    [0.72, 0.8],
  ].map(([x, y]) => ({ x: box.x + x! * box.w, y: box.y + y! * box.h }))
  const radius = Math.min(box.w * 0.19, box.h * 0.2)

  const nodes: Node[] = []
  const links: [number, number][] = []
  const hubs: number[] = []

  centres.forEach((centre, cluster) => {
    const hub = nodes.length
    hubs.push(hub)
    nodes.push({ ...centre, cluster, angle: 0, phase: random() * 6 })
    taglines[cluster]!.nodes.forEach((label, i) => {
      const angle = (i / 5) * Math.PI * 2 - Math.PI / 2 + 0.3
      const reach = radius * (0.85 + random() * 0.3)
      nodes.push({
        x: centre.x + Math.cos(angle) * reach,
        y: centre.y + Math.sin(angle) * reach,
        cluster,
        label,
        angle,
        phase: random() * 6,
      })
      links.push([hub, nodes.length - 1])
      if (i > 0) links.push([nodes.length - 2, nodes.length - 1])
    })
  })

  const scattered = wide ? 46 : 14
  for (let i = 0; i < scattered; i++) {
    const node = {
      x: wide ? random() * width : box.x + random() * box.w,
      y: wide ? random() * height : box.y + random() * box.h,
      cluster: -1,
      angle: 0,
      phase: random() * 6,
    }
    const nearest = nodes
      .map((other, index) => ({ index, distance: Math.hypot(other.x - node.x, other.y - node.y) }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 2)
    nodes.push(node)
    nearest.forEach(({ index }) => links.push([index, nodes.length - 1]))
  }
  return { nodes, links, hubs }
}

export default function HeroGraph({ active, still }: { active: number; still: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const activeRef = useRef(active)
  activeRef.current = active

  useEffect(() => {
    const canvas = canvasRef.current!
    const context = canvas.getContext('2d')!
    const glow: number[] = taglines.map((_, i) => (i === activeRef.current ? 1 : 0))
    let graph = layout(1, 1)
    let width = 0
    let height = 0
    let colours = { accent: '', node: '', ink: '', ground: '' }
    let frame = 0
    let visible = true

    const readColours = () => {
      const style = getComputedStyle(document.documentElement)
      const get = (name: string) => style.getPropertyValue(name).trim()
      colours = { accent: get('--accent'), node: get('--node'), ink: get('--ink'), ground: get('--ground') }
    }

    const draw = (time: number) => {
      const t = still ? 0 : time / 1000
      glow.forEach((value, i) => {
        const target = i === activeRef.current ? 1 : 0
        glow[i] = still ? target : value + (target - value) * 0.06
      })
      const at = graph.nodes.map((n) => ({
        x: n.x + Math.sin(t * 0.5 + n.phase) * 5,
        y: n.y + Math.cos(t * 0.4 + n.phase * 2) * 5,
      }))
      const line = (a: number, b: number, colour: string, alpha: number, thickness: number) => {
        context.globalAlpha = alpha
        context.strokeStyle = colour
        context.lineWidth = thickness
        context.beginPath()
        context.moveTo(at[a]!.x, at[a]!.y)
        context.lineTo(at[b]!.x, at[b]!.y)
        context.stroke()
      }

      context.clearRect(0, 0, width, height)
      for (const [a, b] of graph.links) {
        const loose = graph.nodes[b]!.cluster < 0
        line(a, b, colours.node, loose ? 0.13 : 0.32, 1)
        const lit = loose ? 0 : glow[graph.nodes[b]!.cluster]!
        if (lit > 0.02) line(a, b, colours.accent, lit * 0.9, 2)
      }
      // "End to end" runs the thread through every cluster.
      const [h0, h1, h2, h3] = graph.hubs as [number, number, number, number]
      for (const [a, b] of [[h0, h1], [h1, h3], [h3, h2]] as const) {
        line(a, b, colours.node, 0.32, 1)
        if (glow[3]! > 0.02) line(a, b, colours.accent, glow[3]!, 2.5)
      }

      context.font = "500 12px 'Martian Mono Variable', monospace"
      context.textBaseline = 'middle'
      graph.nodes.forEach((node, i) => {
        const { x, y } = at[i]!
        const lit = node.cluster < 0 ? 0 : glow[node.cluster]!
        const hub = graph.hubs.includes(i)
        const size = node.cluster < 0 ? 2 : hub ? 8 : 4.5
        const dot = (colour: string, alpha: number, r: number) => {
          context.globalAlpha = alpha
          context.fillStyle = colour
          context.beginPath()
          context.arc(x, y, r, 0, Math.PI * 2)
          context.fill()
        }
        if (node.cluster >= 0) dot(colours.ground, 1, size + 2)
        dot(colours.node, node.cluster < 0 ? 0.35 : 0.8, size)
        if (lit > 0.02) dot(colours.accent, lit, size + lit * 1.5)
      })
      graph.nodes.forEach((node, i) => {
        const lit = node.cluster < 0 ? 0 : glow[node.cluster]!
        if (!node.label || lit < 0.05) return
        const textWidth = context.measureText(node.label).width
        const right = Math.cos(node.angle) >= 0
        const beside = at[i]!.x + (right ? 12 : -12 - textWidth)
        // With no room beside the node, the label goes underneath it.
        const fits = beside >= 8 && beside + textWidth + 8 <= width
        const wanted = fits ? beside : at[i]!.x - textWidth / 2
        const y = at[i]!.y + (fits ? 0 : 20)
        const x = Math.max(8, Math.min(width - textWidth - 8, wanted))
        context.globalAlpha = lit * 0.85
        context.fillStyle = colours.ground
        context.fillRect(x - 4, y - 9, textWidth + 8, 18)
        context.globalAlpha = lit
        context.fillStyle = colours.ink
        context.fillText(node.label, x, y)
      })
      context.globalAlpha = 1
      if (!still && visible) frame = requestAnimationFrame(draw)
    }

    const redraw = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      graph = layout(width, height)
      redraw()
    })
    const theme = new MutationObserver(() => {
      readColours()
      redraw()
    })
    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry!.isIntersecting
      if (visible) redraw()
    })

    readColours()
    resize.observe(canvas)
    onScreen.observe(canvas)
    theme.observe(document.documentElement, { attributeFilter: ['data-theme', 'data-accent'] })
    document.fonts.ready.then(redraw)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      onScreen.disconnect()
      theme.disconnect()
    }
  }, [still])

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}
