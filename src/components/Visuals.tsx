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
export function MoneyTrail({ caption = true }: { caption?: boolean }) {
  const reduced = useReducedMotion()
  const at = (id: string) => accounts.find((account) => account.id === id)!

  return (
    <figure>
      <svg
        viewBox="40 10 480 330"
        role="img"
        aria-label="Example graph of seven accounts. Money moves from A to B to C to D and back to A, and that cycle is highlighted."
        className="mx-auto w-full max-w-[17rem]"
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
      {caption && (
        <figcaption className="mt-2 text-sm text-muted">Example: money leaves account A and returns through B, C and D.</figcaption>
      )}
    </figure>
  )
}

const models = ['AdaFace IR101', 'ArcFace R100', 'ArcFace R50']

export function VetoDemo() {
  const [votes, setVotes] = useState([true, true, true])
  const matched = votes.every(Boolean)

  return (
    <div>
      <div className="grid gap-2 sm:grid-cols-3">
        {models.map((model, i) => (
          <button
            key={model}
            onClick={() => setVotes(votes.map((vote, n) => (n === i ? !vote : vote)))}
            className={`flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-lg border px-3.5 py-2 text-left transition duration-200 active:scale-[0.98] sm:block ${votes[i] ? 'border-line bg-ground hover:border-node' : 'border-accent bg-accent/10'}`}
          >
            <span className="block text-sm text-muted">{model}</span>
            <span className={`block font-semibold ${votes[i] ? '' : 'text-accent'}`}>{votes[i] ? 'Match' : 'Veto'}</span>
          </button>
        ))}
      </div>
      <p className="mt-2.5 flex flex-wrap gap-x-2">
        <span role="status" className="font-semibold">{matched ? 'Match accepted' : 'Match rejected'}</span>
        <span className="text-muted">Click a model to change its vote.</span>
      </p>
    </div>
  )
}

export function VillageDots() {
  return (
    <div role="img" aria-label="727 dots, one for each village" className="flex flex-wrap gap-[3px] sm:gap-1">
      {Array.from({ length: 727 }, (_, i) => (
        <span
          key={i}
          className="size-1 rounded-full bg-node transition-colors duration-1000 hover:bg-accent hover:duration-0 sm:size-1.5"
        />
      ))}
    </div>
  )
}

export function Pipeline({ steps }: { steps: string[] }) {
  return (
    <ol aria-label="Pipeline" className="relative space-y-2.5 before:absolute before:inset-y-3 before:left-[7px] before:w-0.5 before:bg-accent">
      {steps.map((step, i) => (
        <li key={step} className="relative flex items-center gap-4">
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
