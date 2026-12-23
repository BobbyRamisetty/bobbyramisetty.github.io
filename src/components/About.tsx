import { motion, useReducedMotion } from 'framer-motion'
import { profile, timeline } from '../content'
import { Section } from './ui'

export default function About() {
  const reduced = useReducedMotion()

  return (
    <Section id="about" title="About">
      <div className={profile.photo ? 'grid gap-8 md:grid-cols-[auto_1fr] md:gap-12' : undefined}>
        {profile.photo && (
          <img
            src={import.meta.env.BASE_URL + profile.photo}
            alt={`Portrait of ${profile.name}`}
            className="size-40 rounded-2xl object-cover"
          />
        )}
        <p className="max-w-[52ch] text-xl leading-normal font-medium tracking-tight text-pretty sm:text-2xl sm:leading-normal lg:text-[2rem] lg:leading-[1.4]">
          {profile.summary}
        </p>
      </div>

      {/* Runs down the page on phones and across it on laptops. The line draws once. */}
      <div className="relative mt-10 lg:mt-[clamp(2rem,8svh,5rem)]">
        <motion.div
          aria-hidden="true"
          className="absolute top-2 bottom-14 left-[9px] w-0.5 origin-top-left bg-accent lg:right-[calc(25%-1.5rem)] lg:bottom-auto lg:left-2 lg:h-0.5 lg:w-auto lg:translate-y-px"
          initial={reduced ? false : { scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: [0.3, 0.7, 0.2, 1] }}
        />
        <ol className="relative grid gap-7 lg:grid-cols-4 lg:gap-8">
          {timeline.map(({ when, what }, i) => {
            const now = i === timeline.length - 1
            return (
              <li key={when} className="relative pl-10 lg:pt-10 lg:pl-0">
                <span
                  aria-hidden="true"
                  className={`absolute top-0.5 left-0 size-5 rounded-full border-[3px] border-accent lg:top-0 ${now ? 'bg-accent ring-4 ring-accent/20' : 'bg-ground'}`}
                />
                <p className="text-lg font-bold tracking-tight">{when}</p>
                <p className={`mt-1 max-w-[30ch] leading-relaxed ${now ? '' : 'text-muted'}`}>{what}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
