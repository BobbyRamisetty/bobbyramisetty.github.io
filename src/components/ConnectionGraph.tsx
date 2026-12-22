import { motion, useReducedMotion } from 'framer-motion'

const points = [
  { x: 62, y: 190 },
  { x: 160, y: 85 },
  { x: 275, y: 170 },
  { x: 375, y: 50 },
  { x: 500, y: 115 },
]

type Props = { visitor: string; steps: { label: string; done: boolean }[] }

// A link chart from the visitor to Bobby. Each finished form field lights its step.
export default function ConnectionGraph({ visitor, steps }: Props) {
  const reduced = useReducedMotion()
  const connected = steps.every((step) => step.done)
  const lit = [true, ...steps.map((step) => step.done), connected]
  const name = visitor.trim() || 'You'
  const labels = [name.length > 12 ? `${name.slice(0, 11)}…` : name, ...steps.map((step) => step.label), 'Bobby']

  return (
    <svg viewBox="0 0 560 255" aria-hidden="true" className="w-full max-w-md">
      {points.slice(1).map((to, i) => {
        const from = points[i]!
        const d = `M${from.x} ${from.y} L${to.x} ${to.y}`
        return (
          <g key={d} className="stroke-on-accent" fill="none" strokeLinecap="round">
            <path d={d} strokeWidth="2" strokeDasharray="2 9" opacity="0.7" />
            <motion.path
              d={d}
              strokeWidth="6"
              initial={false}
              animate={{ pathLength: lit[i + 1] ? 1 : 0, opacity: lit[i + 1] ? 1 : 0 }}
              transition={{ duration: reduced ? 0 : 0.5 }}
            />
          </g>
        )
      })}
      {points.map(({ x, y }, i) => {
        const end = i === 0 || i === points.length - 1
        const peak = i === 1 || i === 3 // labels go above peaks, clear of the lines
        return (
          <g key={x}>
            <circle
              cx={x}
              cy={y}
              r={i === points.length - 1 ? 38 : end ? 24 : 15}
              strokeWidth="4"
              className={`stroke-on-accent transition-[fill] duration-300 ${lit[i] ? 'fill-on-accent' : 'fill-accent'}`}
            />
            <text
              x={x}
              y={y + (i === points.length - 1 ? 70 : end ? 54 : peak ? -28 : 44)}
              textAnchor="middle"
              className={`fill-on-accent ${end ? 'text-[24px] font-bold' : 'font-mono text-[18px]'}`}
            >
              {labels[i]}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
