import { layers, profile, timeline } from '../content'
import { Reveal, Section } from './ui'

export default function About() {
  return (
    <Section id="about" title="About">
      <Reveal className="grid gap-10 md:grid-cols-[3fr_2fr] md:gap-16">
        <div>
          {profile.photo && (
            <img
              src={import.meta.env.BASE_URL + profile.photo}
              alt={`Portrait of ${profile.name}`}
              className="mb-6 size-32 rounded-lg object-cover"
            />
          )}
          <p className="text-xl leading-normal font-medium tracking-tight sm:text-2xl sm:leading-normal lg:text-[1.7rem] lg:leading-[1.42]">
            {profile.summary}
          </p>
        </div>
        <ol className="relative space-y-5 self-center before:absolute before:top-3 before:bottom-14 before:left-[9px] before:w-0.5 before:bg-accent">
          {timeline.map(({ when, what }, i) => {
            const now = i === timeline.length - 1
            return (
              <li key={when} className="relative pl-10">
                <span
                  aria-hidden="true"
                  className={`absolute top-1 left-0 size-5 rounded-full border-[3px] border-accent ${now ? 'bg-accent ring-4 ring-accent/25' : 'bg-ground'}`}
                />
                <p className="font-mono text-sm text-node">{when}</p>
                <p className={`mt-0.5 ${now ? 'text-xl font-bold tracking-tight' : 'text-lg'}`}>{what}</p>
              </li>
            )
          })}
        </ol>
      </Reveal>

      <Reveal className="mt-10 lg:mt-[clamp(1.5rem,5svh,3.5rem)]">
        <ol aria-label="The layers I work across" className="grid overflow-hidden rounded-2xl sm:grid-cols-2 lg:grid-cols-4">
          {layers.map(({ name, detail }, i) => (
            <li
              key={name}
              className={`p-5 ${i === 2 ? 'bg-accent text-on-accent' : 'border border-line bg-raised'}`}
            >
              <p className="text-2xl font-extrabold tracking-[-0.03em]">{name}</p>
              <p className={`mt-1 ${i === 2 ? '' : 'text-muted'}`}>{detail}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  )
}
