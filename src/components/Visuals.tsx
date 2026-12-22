import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'

const accounts = [
  { id: 'A', x: 90, y: 150 },
  { id: 'B', x: 235, y: 55 },
  { id: 'C', x: 385, y: 130 },
  { id: 'D', x: 300, y: 270 },
  { id: 'E', x: 125, y: 300 },
  { id: 'F', x: 465, y: 265 },
  { id: 'G', x: 445, y: 40 },
]
const transfers = ['A-E', 'E-D', 'C-F', 'G-C', 'B-G', 'D-F']
const cycle = 'M90 150 L235 55 L385 130 L300 270 Z'

// An example of fund-flow cycle detection, not real case data.
export function MoneyTrail() {
  const reduced = useReducedMotion()
  const at = (id: string) => accounts.find((account) => account.id === id)!

  return (
    <figure>
      <svg
        viewBox="40 10 480 330"
        role="img"
        aria-label="Example graph of seven accounts. Money moves from A to B to C to D and back to A, and that cycle is highlighted."
        className="mx-auto w-full max-w-md"
      >
        <g className="stroke-node" strokeWidth="1.5" opacity="0.5">
          {transfers.map((pair) => {
            const from = at(pair[0]!)
            const to = at(pair[2]!)
            return <line key={pair} x1={from.x} y1={from.y} x2={to.x} y2={to.y} />
          })}
          <path d={cycle} fill="none" />
        </g>
        <motion.path
          d={cycle}
          fill="none"
          className="stroke-accent"
          strokeWidth="4"
          strokeLinejoin="round"
          initial={reduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
        />
        {accounts.map(({ id, x, y }) => {
          const inCycle = 'ABCD'.includes(id)
          return (
            <g key={id}>
              <circle cx={x} cy={y} r={inCycle ? 23 : 17} className={inCycle ? 'fill-accent' : 'fill-node'} />
              <text
                x={x}
                y={y + 5.5}
                textAnchor="middle"
                className={`font-mono text-[15px] font-bold ${inCycle ? 'fill-on-accent' : 'fill-ground'}`}
              >
                {id}
              </text>
            </g>
          )
        })}
      </svg>
      <figcaption className="mt-2 text-sm text-muted">Example: money leaves account A and returns through B, C and D.</figcaption>
    </figure>
  )
}

const models = ['AdaFace IR101', 'ArcFace R100', 'ArcFace R50']

export function VetoDemo() {
  const [votes, setVotes] = useState([true, true, true])
  const matched = votes.every(Boolean)

  return (
    <div>
      <p className="text-muted">Click a model to change its vote.</p>
      <div className="mt-4 space-y-2">
        {models.map((model, i) => (
          <button
            key={model}
            onClick={() => setVotes(votes.map((vote, n) => (n === i ? !vote : vote)))}
            className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-lg border border-line bg-ground px-4 hover:border-accent"
          >
            <span className="font-mono text-sm">{model}</span>
            <span className={`font-semibold ${votes[i] ? 'text-node' : 'text-accent'}`}>{votes[i] ? 'Match' : 'Veto'}</span>
          </button>
        ))}
      </div>
      <p role="status" className="mt-4 text-2xl font-bold">
        {matched ? 'Match accepted' : 'Match rejected'}
      </p>
    </div>
  )
}

const columns = 61

export function VillageDots() {
  return (
    <svg viewBox={`0 0 ${columns * 10} 120`} role="img" aria-label="727 dots, one for each village" className="w-full fill-node">
      {Array.from({ length: 727 }, (_, i) => (
        <circle
          key={i}
          cx={(i % columns) * 10 + 5}
          cy={Math.floor(i / columns) * 10 + 5}
          r="3.2"
          className="transition-[fill] duration-1000 hover:fill-accent hover:duration-0"
        />
      ))}
    </svg>
  )
}

export function Pipeline({ steps }: { steps: string[] }) {
  return (
    <ol aria-label="Pipeline" className="relative space-y-2.5 before:absolute before:inset-y-3 before:left-[7px] before:w-0.5 before:bg-accent">
      {steps.map((step, i) => (
        <li key={step} className="relative flex items-center gap-4 font-mono text-sm">
          <span
            aria-hidden="true"
            className={`size-4 rounded-full border-2 border-accent ${i === steps.length - 1 ? 'bg-accent' : 'bg-raised'}`}
          />
          {step}
        </li>
      ))}
    </ol>
  )
}
