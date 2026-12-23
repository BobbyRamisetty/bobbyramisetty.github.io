import { AnimatePresence } from 'framer-motion'
import { projects, type Project } from '../projects'
import CaseStudy from './CaseStudy'
import { Chevron, primaryButton, Section } from './ui'
import { MoneyTrail, Pipeline } from './Visuals'

type Props = { openId: string | null; onOpen: (id: string) => void; onClose: () => void }

// The button stretches over the card, so a click anywhere opens the case study.
function Featured({ project, onOpen }: { project: Project; onOpen: (id: string) => void }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ground transition duration-300 hover:-translate-y-1 hover:border-accent">
      <div className="grid h-56 place-items-center overflow-hidden border-b border-line px-6">
        {project.id === 'investigation' ? (
          <div className="w-60"><MoneyTrail caption={false} /></div>
        ) : (
          <Pipeline steps={project.flow} />
        )}
      </div>
      <div className="flex grow flex-col p-5 sm:p-6">
        <h3 className="text-2xl leading-tight font-extrabold tracking-[-0.03em] text-balance">{project.title}</h3>
        <p className="mt-2 text-muted">{project.summary}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-4 pt-5">
          <dl className="flex gap-6">
            {project.results.slice(0, 2).map(({ value, short }) => (
              <div key={value} className="flex flex-col-reverse">
                <dt className="mt-1 text-sm text-muted">{short}</dt>
                <dd className="text-2xl leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap">{value}</dd>
              </div>
            ))}
          </dl>
          <button
            className={`${primaryButton} after:absolute after:inset-0`}
            onClick={() => onOpen(project.id)}
            aria-label={`Read the case study: ${project.short}`}
          >
            Read the case study
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Work({ openId, onOpen, onClose }: Props) {
  const open = projects.find((project) => project.id === openId)

  return (
    <Section id="work" title="Work" raised>
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.slice(0, 2).map((project) => (
          <div key={project.id} className="h-full">
            <Featured project={project} onOpen={onOpen} />
          </div>
        ))}
      </div>

      <div className="mt-14">
        <h3 className="text-2xl leading-tight font-extrabold tracking-[-0.03em]">
          Five systems for public services
        </h3>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {projects.slice(2).map((project) => (
            <li key={project.id}>
              <button
                onClick={() => onOpen(project.id)}
                className="group grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 text-left md:grid-cols-[1fr_2.2fr_auto] md:gap-x-10"
              >
                <span className="text-lg font-bold tracking-tight transition-colors duration-200 group-hover:text-accent">{project.title}</span>
                <span className="col-start-1 text-muted md:col-start-auto">{project.summary}</span>
                <Chevron className="col-start-2 row-span-2 row-start-1 text-muted transition duration-200 group-hover:translate-x-1 group-hover:text-accent md:col-start-auto md:row-span-1" />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>{open && <CaseStudy project={open} onOpen={onOpen} onClose={onClose} />}</AnimatePresence>
    </Section>
  )
}
