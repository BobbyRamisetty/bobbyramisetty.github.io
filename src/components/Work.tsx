import { projects } from '../content'
import { Dialog, Reveal, Section, secondaryButton, Tags } from './ui'
import { MoneyTrail, Pipeline } from './Visuals'

type Props = { openId: string | null; onOpen: (id: string) => void; onClose: () => void }

export default function Work({ openId, onOpen, onClose }: Props) {
  const open = projects.find((project) => project.id === openId)

  return (
    <Section id="work" title="Work">
      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.id} className={i === 0 ? 'lg:col-span-2' : ''}>
            <article className="flex h-full flex-col rounded-2xl border border-line bg-raised p-6 sm:p-8">
              <div className={i === 0 ? 'grid items-center gap-10 lg:grid-cols-2' : ''}>
                <div>
                  <h3
                    className={`font-extrabold tracking-[-0.03em] text-balance ${i === 0 ? 'text-3xl leading-[1.05] sm:text-4xl lg:text-5xl' : 'text-2xl leading-tight sm:text-3xl'}`}
                  >
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-muted">{project.context}</p>
                </div>
                {i === 0 && <MoneyTrail />}
              </div>
              {project.flow && (
                <div className="mt-5">
                  <Pipeline steps={project.flow} />
                </div>
              )}
              <ul className={`mt-6 mb-6 grid gap-3 ${i === 0 ? 'md:grid-cols-3 md:gap-8' : ''}`}>
                {project.highlights.slice(0, 3).map((item) => (
                  <li key={item} className="border-t border-line pt-3">{item}</li>
                ))}
              </ul>
              <div className="mt-auto space-y-4">
                <Tags tags={project.tags} />
                {project.highlights.length > 3 && (
                  <button className={secondaryButton} onClick={() => onOpen(project.id)}>
                    See all {project.highlights.length} highlights
                  </button>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {open && (
        <Dialog label={open.title} onClose={onClose} className="m-auto max-h-[85svh] max-w-2xl overflow-y-auto">
          <div className="p-6 sm:p-8">
            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{open.title}</h3>
            <p className="mt-2 text-muted">{open.context}</p>
            <ul className="my-6 divide-y divide-line border-y border-line">
              {open.highlights.map((item) => (
                <li key={item} className="py-3.5">{item}</li>
              ))}
            </ul>
            <Tags tags={open.tags} />
            <button className={`${secondaryButton} mt-6`} onClick={onClose}>Close</button>
          </div>
        </Dialog>
      )}
    </Section>
  )
}
