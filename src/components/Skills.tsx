import { useState } from 'react'
import { projects, skills } from '../content'
import { Reveal, Section } from './ui'

export default function Skills({ onOpenProject }: { onOpenProject: (id: string) => void }) {
  const [selected, setSelected] = useState('LangGraph')
  const usedIn = skills.flatMap((group) => group.items).find((item) => item.name === selected)?.usedIn ?? []

  return (
    <Section id="skills" title="Skills">
      <Reveal className="grid gap-10 lg:grid-cols-[1fr_18rem] lg:gap-14">
        <div className="divide-y divide-line border-y border-line">
          {skills.map(({ group, items }) => (
            <div key={group} className="grid gap-3 py-5 sm:grid-cols-[11rem_1fr]">
              <h3 className="pt-2 font-semibold">{group}</h3>
              <ul className="flex flex-wrap gap-2">
                {items.map(({ name, usedIn }) => (
                  <li key={name}>
                    {usedIn ? (
                      <button
                        aria-pressed={selected === name}
                        onClick={() => setSelected(name)}
                        className="min-h-11 cursor-pointer rounded-md border border-line bg-raised px-3.5 hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
                      >
                        {name}
                      </button>
                    ) : (
                      <span className="inline-flex min-h-11 items-center px-2 text-muted">{name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="sticky top-[67px] z-10 order-first self-start bg-ground py-3 lg:top-28 lg:order-none">
          <p className="text-muted">Pick a boxed skill to see where I used it.</p>
          <div aria-live="polite" className="mt-2 border-l-2 lg:mt-5 border-accent pl-5">
            <p className="text-2xl font-bold">{selected}</p>
            <ul className="flex gap-6 overflow-x-auto lg:mt-2 lg:block">
              {projects
                .filter((project) => usedIn.includes(project.id))
                .map((project) => (
                  <li key={project.id} className="shrink-0">
                    <button
                      onClick={() => onOpenProject(project.id)}
                      className="min-h-11 cursor-pointer text-left underline decoration-accent decoration-2 underline-offset-4 hover:text-accent"
                    >
                      {project.short}
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
