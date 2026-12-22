import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Reveal, Section } from './ui'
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

const figure = 'text-5xl leading-none font-extrabold tracking-[-0.04em]'
const panel = 'rounded-2xl border border-line bg-raised p-5 sm:p-6'

export default function Impact() {
  return (
    <Section id="impact" title="Impact">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        <Reveal className="flex flex-col justify-between rounded-2xl bg-accent p-5 text-on-accent sm:p-6 lg:col-span-5">
          <div>
            <p className="text-8xl leading-[0.85] font-extrabold tracking-[-0.06em] lg:text-9xl lg:leading-[0.85]">
              <CountUp value={4.4} decimals={1} suffix="×" />
            </p>
            <p className="mt-4 max-w-sm text-xl font-semibold tracking-tight">
              faster face detection with fixed-shape ONNX inputs
            </p>
          </div>
          <div className="mt-6 space-y-2.5 font-mono text-xs" aria-hidden="true">
            <div>
              <p className="mb-1">Latency before</p>
              <div className="h-4 rounded-sm bg-on-accent" />
            </div>
            <div>
              <p className="mb-1">Latency after</p>
              <div className="h-4 rounded-sm bg-on-accent" style={{ width: `${100 / 4.4}%` }} />
            </div>
          </div>
        </Reveal>
        <Reveal className={`${panel} lg:col-span-4`}>
          <p className={figure}>Zero</p>
          <p className="mt-2 mb-3">
            false positives is the design goal, so any of the 3 models can veto a match. Click one to try it.
          </p>
          <VetoDemo />
        </Reveal>
        <Reveal className="grid content-between gap-6 py-2 sm:grid-cols-2 md:col-span-2 lg:col-span-3 lg:grid-cols-1 lg:pl-4">
          <div>
            <p className={figure}>1+ year</p>
            <p className="mt-2 text-lg text-muted">shipping production AI</p>
          </div>
          <div>
            <p className={figure}><CountUp value={4} /> fields</p>
            <p className="mt-2 text-lg text-muted">
              with production platforms: law enforcement, health, public leasing and cyber-crime
            </p>
          </div>
        </Reveal>
        <Reveal className={`${panel} grid items-center gap-4 lg:py-4 md:col-span-2 lg:col-span-12 lg:grid-cols-[22rem_1fr] lg:gap-8`}>
          <div>
            <p className="flex items-center gap-4 text-lg leading-snug">
              <span className={figure}><CountUp value={727} /></span>
              <span>villages on a malnutrition heatmap, shipped. One dot each.</span>
            </p>
          </div>
          <VillageDots />
        </Reveal>
      </div>
    </Section>
  )
}
