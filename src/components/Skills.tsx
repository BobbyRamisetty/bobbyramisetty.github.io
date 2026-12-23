import { motion, useReducedMotion } from 'framer-motion'
import { useLayoutEffect, useRef, useState } from 'react'
import { skills } from '../content'
import { projects } from '../projects'
import { Reveal, Section } from './ui'

const allSkills = skills.flatMap((group) => group.items)

// Curves from the selected skill to every project built with it. Laptop widths and up.
function useThreads(selected: string) {
  const board = useRef<HTMLDivElement>(null)
  const [paths, setPaths] = useState<{ id: string; d: string }[]>([])

  useLayoutEffect(() => {
    const element = board.current!
    const measure = () => {
      const chip = element.querySelector('[data-skill][aria-pressed="true"]')
      if (!chip || !matchMedia('(min-width: 64rem)').matches) return setPaths([])
      const origin = element.getBoundingClientRect()
      const from = chip.getBoundingClientRect()
      const x1 = from.right - origin.left
      const y1 = from.top + from.height / 2 - origin.top
      setPaths(
        [...element.querySelectorAll<HTMLElement>('[data-used="true"]')].map((dot) => {
          const to = dot.getBoundingClientRect()
          const x2 = to.left + to.width / 2 - origin.left
          const y2 = to.top + to.height / 2 - origin.top
          const bend = Math.max(60, (x2 - x1) * 0.55)
          return { id: dot.dataset.project!, d: `M${x1} ${y1} C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}` }
        }),
      )
    }
    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(element)
    return () => resize.disconnect()
  }, [selected])

  return { board, paths }
}

export default function Skills({ onOpenProject }: { onOpenProject: (id: string) => void }) {
  const [selected, setSelected] = useState('RAG')
  const reduced = useReducedMotion()
  const { board, paths } = useThreads(selected)
  const usedIn = allSkills.find((item) => item.name === selected)?.usedIn ?? []

  return (
    <Section id="skills" title="Skills">
      <Reveal>
        <div ref={board} className="relative grid gap-6 lg:grid-cols-[1fr_16rem] lg:gap-16">
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block">
            {paths.map(({ id, d }) => (
              <motion.path
                key={selected + id}
                d={d}
                fill="none"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="stroke-accent"
                initial={reduced ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
              />
            ))}
          </svg>

          <div className="relative grid min-w-0 gap-x-10 gap-y-6 md:grid-cols-2">
            {skills.map(({ group, items }) => (
              <div key={group} className="border-t border-line pt-3">
                <h3 className="mb-2.5 font-semibold">{group}</h3>
                <ul className="flex flex-wrap gap-1.5">
                  {items.map(({ name, usedIn }) => (
                    <li key={name}>
                      {usedIn ? (
                        <button
                          data-skill
                          aria-pressed={selected === name}
                          onClick={() => setSelected(name)}
                          className="min-h-11 cursor-pointer rounded-md border border-line bg-raised px-3 hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent lg:min-h-9"
                        >
                          {name}
                        </button>
                      ) : (
                        <span className="inline-flex min-h-11 items-center px-2 text-muted lg:min-h-9">{name}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="sticky top-[67px] z-10 order-first min-w-0 self-start bg-ground py-3 lg:static lg:order-none lg:self-stretch lg:bg-transparent lg:py-0">
            <p className="text-muted">Pick a skill to see the projects built with it.</p>
            <p aria-live="polite" className="mt-1 text-2xl font-bold tracking-tight">
              {selected}
              <span className="ml-2 text-base font-normal text-muted">
                {usedIn.length} {usedIn.length === 1 ? 'project' : 'projects'}
              </span>
            </p>
            <ul className="flex gap-6 overflow-x-auto lg:mt-4 lg:block lg:space-y-1.5">
              {projects.map((project) => {
                const used = usedIn.includes(project.id)
                return (
                  <li key={project.id} className={`shrink-0 ${used ? '' : 'hidden lg:block'}`}>
                    <button
                      onClick={() => onOpenProject(project.id)}
                      className={`flex min-h-11 cursor-pointer items-center gap-3 text-left hover:text-accent ${used ? 'font-semibold' : 'text-muted'}`}
                    >
                      <span
                        data-project={project.id}
                        data-used={used}
                        className={`size-3.5 shrink-0 rounded-full border-2 transition-colors ${used ? 'border-accent bg-accent' : 'border-muted bg-ground'}`}
                      />
                      {project.short}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
