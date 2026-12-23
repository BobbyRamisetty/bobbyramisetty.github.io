import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Section } from './ui'
import { VetoDemo, VillageDots } from './Visuals'

// Renders the real value first; the count only replays it once in view.
function CountUp({ value, decimals = 0, suffix = '' }: { value: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.8 })
  const reduced = useReducedMotion()
  const final = value.toFixed(decimals) + suffix

  useEffect(() => {
    if (!inView || reduced) return
    const run = animate(0, value, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (now) => {
        if (ref.current) ref.current.textContent = now.toFixed(decimals) + suffix
      },
    })
    return () => {
      run.stop()
      if (ref.current) ref.current.textContent = final
    }
  }, [inView, reduced, value, decimals, suffix, final])

  return (
    <>
      <span className="sr-only">{final}</span>
      <span ref={ref} aria-hidden="true">{final}</span>
    </>
  )
}

const row = 'grid items-center gap-x-10 gap-y-4 py-6 md:grid-cols-[13rem_1fr] lg:grid-cols-[15rem_1fr_minmax(0,35rem)] lg:py-[clamp(0.9rem,2.4svh,1.75rem)]'
const figure = 'text-6xl leading-none font-extrabold tracking-[-0.05em] lg:text-7xl lg:leading-none'
const evidence = 'md:col-span-2 lg:col-span-1'

function Latency() {
  const reduced = useReducedMotion()
  const bars = [
    { label: 'Before', ms: 237, colour: 'bg-node' },
    { label: 'After', ms: 54, colour: 'bg-accent' },
  ]
  return (
    <dl className="space-y-3">
      {bars.map(({ label, ms, colour }) => (
        <div key={label} className="grid grid-cols-[3.5rem_1fr_4rem] items-center gap-3">
          <dt className="text-muted">{label}</dt>
          <dd aria-hidden="true" className="h-5">
            <motion.div
              className={`h-full origin-left rounded-sm ${colour}`}
              style={{ width: `${(ms / 237) * 100}%` }}
              initial={reduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
            />
          </dd>
          <dd className="font-semibold whitespace-nowrap">{ms} ms</dd>
        </div>
      ))}
    </dl>
  )
}

// Every row reads the same way: the number, what it means, then the evidence.
export default function Impact() {
  return (
    <Section id="impact" title="Impact" raised>
      <div className="divide-y divide-line border-t border-line">
        <div className={row}>
          <p className={`${figure} text-accent`}><CountUp value={4.4} decimals={1} suffix="×" /></p>
          <p className="max-w-[34ch] text-lg">faster face detection with fixed-shape ONNX inputs</p>
          <div className={evidence}><Latency /></div>
        </div>
        <div className={row}>
          <p className={figure}>Zero</p>
          <p className="max-w-[34ch] text-lg">false positives is the design goal, so any of the 3 models can veto a match</p>
          <div className={evidence}><VetoDemo /></div>
        </div>
        <div className={row}>
          <p className={figure}><CountUp value={727} /></p>
          <p className="max-w-[34ch] text-lg">villages on a malnutrition heatmap, shipped. One dot each.</p>
          <div className={evidence}><VillageDots /></div>
        </div>
        <div className="grid gap-x-10 gap-y-4 pt-6 lg:grid-cols-2 lg:pt-[clamp(0.9rem,2.4svh,1.75rem)]">
          <p className="flex flex-wrap items-baseline gap-x-4">
            <span className="text-3xl font-extrabold tracking-[-0.04em]">1+ year</span>
            <span className="text-muted">shipping production AI</span>
          </p>
          <p className="flex flex-wrap items-baseline gap-x-4 lg:flex-nowrap">
            <span className="text-3xl font-extrabold tracking-[-0.04em] whitespace-nowrap">4 fields</span>
            <span className="text-muted">law enforcement, health, public resources and cyber-crime</span>
          </p>
        </div>
      </div>
    </Section>
  )
}
