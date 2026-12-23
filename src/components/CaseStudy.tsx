import { useReducedMotion } from 'framer-motion'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { projects, type Project } from '../projects'
import { Dialog, primaryButton, secondaryButton, Tags } from './ui'
import { canUse3D, SceneBoundary } from '../three/support'
import { MoneyTrail, Pipeline } from './Visuals'

const ProjectScene = lazy(() => import('../three/ProjectScene'))

function Scene({ id }: { id: 'investigation' | 'arrivo' }) {
  const reduced = useReducedMotion()
  const [lost, setLost] = useState(false)
  const flat = id === 'investigation' ? <MoneyTrail /> : null
  if (reduced || lost || !canUse3D()) return flat
  return (
    <SceneBoundary fallback={flat}>
      <Suspense fallback={<div className="h-64 rounded-xl border border-line bg-ground sm:h-80" />}>
        <ProjectScene id={id} onLost={() => setLost(true)} />
      </Suspense>
    </SceneBoundary>
  )
}

type Props = { project: Project; onOpen: (id: string) => void; onClose: () => void }

export default function CaseStudy({ project, onOpen, onClose }: Props) {
  const title = useRef<HTMLHeadingElement>(null)
  const next = projects[(projects.indexOf(project) + 1) % projects.length]!

  // On open and on "Next", start at the top and announce the new title.
  useEffect(() => {
    title.current?.closest('dialog')?.scrollTo({ top: 0, behavior: 'instant' })
    title.current?.focus({ preventScroll: true })
  }, [project])

  return (
    <Dialog label={project.title} onClose={onClose} className="m-auto max-h-[92svh] max-w-5xl overflow-y-auto">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-raised px-5 py-2.5 sm:px-8">
        <p className="truncate font-semibold">{project.short}</p>
        <button className={secondaryButton} onClick={onClose}>Close</button>
      </div>
      <article className="px-5 py-6 sm:px-8 sm:py-8">
        <h3
          ref={title}
          tabIndex={-1}
          className="max-w-3xl text-3xl leading-[1.05] font-extrabold tracking-[-0.035em] text-balance outline-none sm:text-4xl"
        >
          {project.title}
        </h3>
        <p className="mt-3 max-w-2xl text-muted">{project.summary}</p>
        <p className="mt-4 max-w-2xl font-semibold">{project.role}</p>

        {project.results.length > 0 && (
          <dl className="mt-6 grid gap-5 border-y border-line py-6 sm:grid-flow-col sm:auto-cols-fr">
            {project.results.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-muted">{label}</dt>
                <dd className="text-3xl leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap text-accent">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        {(project.id === 'investigation' || project.id === 'arrivo') && (
          <div className="mt-6">
            <Scene key={project.id} id={project.id} />
          </div>
        )}

        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-14">
          <section>
            <h4 className="text-xl font-bold tracking-tight">The problem</h4>
            <p className="mt-3 leading-relaxed">{project.problem}</p>
          </section>
          <section>
            <h4 className="text-xl font-bold tracking-tight">How it works</h4>
            <div className="mt-5">
              <Pipeline steps={project.flow} />
            </div>
          </section>
        </div>

        <section className="mt-9">
          <h4 className="text-xl font-bold tracking-tight">The hard parts</h4>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {project.challenges.map(({ problem, solution }) => (
              <li key={problem} className="grid gap-2 py-3.5 md:grid-cols-[2fr_3fr] md:gap-10">
                <p className="font-semibold">{problem}</p>
                <p className="leading-relaxed">{solution}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-9">
          <h4 className="text-xl font-bold tracking-tight">Also in this project</h4>
          <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 marker:text-accent">
            {project.also.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <div className="mt-10">
          <Tags tags={project.tags} />
        </div>
        <button className={`${primaryButton} mt-10 py-2 text-left`} onClick={() => onOpen(next.id)}>
          Next: {next.short}
        </button>
      </article>
    </Dialog>
  )
}
