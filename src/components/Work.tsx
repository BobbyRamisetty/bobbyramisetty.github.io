import { projects, type Project } from '../projects'
import CaseStudy from './CaseStudy'
import { primaryButton, Reveal, Section } from './ui'
import { MoneyTrail, Pipeline } from './Visuals'

type Props = { openId: string | null; onOpen: (id: string) => void; onClose: () => void }

function Featured({ project, onOpen }: { project: Project; onOpen: (id: string) => void }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-line bg-raised p-5 sm:p-6">
      <h3 className="text-2xl leading-tight font-extrabold tracking-[-0.03em] text-balance">{project.title}</h3>
      <div className="mt-3 mb-5 grid grow items-center gap-5 sm:grid-cols-2">
        <p className="self-start text-muted">{project.summary}</p>
        {project.id === 'investigation' ? <MoneyTrail /> : <Pipeline steps={project.flow} />}
      </div>
      <dl className="grid gap-4 border-t border-line pt-4 sm:auto-cols-fr sm:grid-flow-col">
        {project.results.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-sm text-muted">{label}</dt>
            <dd className="text-2xl leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap text-accent">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5">
        <button className={primaryButton} onClick={() => onOpen(project.id)} aria-label={`Read the case study: ${project.short}`}>
          Read the case study
        </button>
      </div>
    </article>
  )
}

export default function Work({ openId, onOpen, onClose }: Props) {
  const open = projects.find((project) => project.id === openId)

  return (
    <Section id="work" title="Work">
      <div className="grid gap-4 lg:grid-cols-2">
        {projects.slice(0, 2).map((project) => (
          <Reveal key={project.id}>
            <Featured project={project} onOpen={onOpen} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10">
        <h3 className="text-2xl leading-tight font-extrabold tracking-[-0.03em]">
          Five systems for public services
        </h3>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {projects.slice(2).map((project) => (
            <li key={project.id}>
              <button
                onClick={() => onOpen(project.id)}
                className="group grid w-full cursor-pointer gap-x-10 gap-y-1.5 py-4 text-left transition-[padding,background-color] hover:bg-raised hover:px-5 focus-visible:bg-raised focus-visible:px-5 md:grid-cols-[1fr_2.2fr_auto] md:items-center"
              >
                <span className="text-lg font-bold tracking-tight">{project.title}</span>
                <span className="text-muted">{project.summary}</span>
                <span className="font-semibold underline decoration-accent decoration-2 underline-offset-4 group-hover:text-accent">
                  Read more
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Reveal>

      {open && <CaseStudy project={open} onOpen={onOpen} onClose={onClose} />}
    </Section>
  )
}
