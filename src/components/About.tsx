import { facts, profile } from '../content'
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
          <p className="text-xl leading-normal font-medium tracking-tight sm:text-2xl sm:leading-normal lg:text-[2.1rem] lg:leading-[1.4]">{profile.summary}</p>
        </div>
        <dl className="space-y-6 self-center border-l-2 border-accent pl-6">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono text-sm text-node">{fact.label}</dt>
              <dd className="mt-1 text-lg lg:text-xl">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  )
}
