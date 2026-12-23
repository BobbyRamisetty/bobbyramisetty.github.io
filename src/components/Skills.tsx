import { useState } from 'react'
import { skills } from '../content'
import { projects } from '../projects'
import { Chevron, Section } from './ui'

const allSkills = skills.flatMap((group) => group.items)

export default function Skills({ onOpenProject }: { onOpenProject: (id: string) => void }) {
  const [selected, setSelected] = useState('RAG')
  const usedIn = allSkills.find((item) => item.name === selected)?.usedIn ?? []

  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-8 lg:grid-cols-[1fr_19rem] lg:gap-10">
        <dl className="min-w-0 self-start divide-y divide-line border-y border-line">
          {skills.map(({ group, items }) => (
            <div key={group} className="grid gap-x-3 gap-y-2 py-4 md:grid-cols-[10.5rem_1fr] lg:py-[clamp(0.25rem,0.9svh,0.9rem)]">
              <dt className="font-semibold md:pt-2.5 lg:pt-1.5">{group}</dt>
              <dd>
                <ul className="flex flex-wrap gap-1.5">
                  {items.map(({ name, usedIn }) => (
                    <li key={name}>
                      {usedIn ? (
                        <button
                          aria-pressed={selected === name}
                          onClick={() => setSelected(name)}
                          className="min-h-11 cursor-pointer rounded-lg bg-raised px-2.5 transition-colors duration-200 hover:text-accent aria-pressed:bg-accent aria-pressed:text-on-accent lg:min-h-9"
                        >
                          {name}
                        </button>
                      ) : (
                        <span className="inline-flex min-h-11 items-center px-2.5 text-muted lg:min-h-9">{name}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>

        <div className="sticky top-16 z-10 order-first -mx-5 min-w-0 border-b border-line bg-ground px-5 py-3 sm:-mx-8 sm:px-8 lg:static lg:order-none lg:mx-0 lg:self-start lg:rounded-2xl lg:border lg:bg-raised lg:p-5">
          <p className="text-sm text-muted">Pick a skill to see where I used it.</p>
          <p aria-live="polite" className="mt-1 text-2xl font-extrabold tracking-[-0.03em]">
            {selected}
            <span className="ml-2 text-base font-normal tracking-normal text-muted">
              {usedIn.length} {usedIn.length === 1 ? 'project' : 'projects'}
            </span>
          </p>
          {/* All projects stay listed on laptops, so the panel never changes height. */}
          <ul className="flex gap-2 overflow-x-auto lg:mt-3 lg:block">
            {projects.map((project) => {
              const used = usedIn.includes(project.id)
              return (
                <li key={project.id} className={`shrink-0 ${used ? '' : 'hidden lg:block'}`}>
                  <button
                    onClick={() => onOpenProject(project.id)}
                    className={`group flex min-h-11 w-full cursor-pointer items-center gap-3 text-left transition duration-300 hover:text-accent ${used ? 'font-semibold' : 'text-muted'}`}
                  >
                    <span
                      data-used={used}
                      className={`h-5 w-1 shrink-0 rounded-full transition-colors duration-300 ${used ? 'bg-accent' : 'bg-line'}`}
                    />
                    {project.short}
                    <Chevron className="ml-auto hidden text-muted transition duration-200 group-hover:translate-x-0.5 group-hover:text-accent lg:block" />
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </Section>
  )
}
