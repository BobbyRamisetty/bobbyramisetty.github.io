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

const figure = 'text-6xl leading-none font-extrabold tracking-[-0.04em] sm:text-8xl'
const panel = 'rounded-2xl border border-line bg-raised p-6 sm:p-10'

export default function Impact() {
  return (
    <Section id="impact" title="Impact">
      <div className="grid gap-5 lg:grid-cols-12">
        <Reveal className="flex flex-col justify-between rounded-2xl bg-accent p-6 text-on-accent sm:p-10 lg:col-span-7">
          <div>
            <p className="text-[clamp(6.5rem,17vw,14rem)] leading-[0.8] font-extrabold tracking-[-0.06em]">
              <CountUp value={4.4} decimals={1} suffix="×" />
            </p>
            <p className="mt-8 max-w-md text-2xl font-semibold tracking-tight">
              faster face detection with fixed-shape ONNX inputs
            </p>
          </div>
          <div className="mt-12 space-y-4 font-mono text-sm" aria-hidden="true">
            <div>
              <p className="mb-1.5">Latency before</p>
              <div className="h-6 rounded bg-on-accent" />
            </div>
            <div>
              <p className="mb-1.5">Latency after</p>
              <div className="h-6 rounded bg-on-accent" style={{ width: `${100 / 4.4}%` }} />
            </div>
          </div>
        </Reveal>
        <Reveal className={`${panel} lg:col-span-5`}>
          <p className={figure}>Zero</p>
          <p className="mt-4 mb-8 text-xl">false positives is the design goal, so any of the 3 models can veto a match.</p>
          <VetoDemo />
        </Reveal>
        <Reveal className={`${panel} grid items-center gap-8 lg:col-span-12 lg:grid-cols-[18rem_1fr] lg:gap-12`}>
          <div>
            <p className={figure}><CountUp value={727} /></p>
            <p className="mt-4 text-xl">villages on a malnutrition heatmap, shipped. One dot each.</p>
          </div>
          <VillageDots />
        </Reveal>
        <Reveal className="py-8 lg:col-span-5 lg:px-10">
          <p className={figure}>1+ year</p>
          <p className="mt-4 text-xl text-muted">shipping production AI</p>
        </Reveal>
        <Reveal className="py-8 lg:col-span-7 lg:px-10">
          <p className={figure}><CountUp value={4} /> fields</p>
          <p className="mt-4 text-xl text-muted">
            with production platforms: law enforcement, health, public leasing and cyber-crime
          </p>
        </Reveal>
      </div>
    </Section>
  )
}
