import { useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { profile, taglines } from '../content'
import HeroGraph from './HeroGraph'
import { primaryButton, secondaryButton } from './ui'

const phrases = taglines.map((item) => item.phrase)

function useTypewriter(still: boolean) {
  const [index, setIndex] = useState(0)
  const [length, setLength] = useState(phrases[0]!.length)
  const [deleting, setDeleting] = useState(false)
  const phrase = phrases[index]!

  useEffect(() => {
    if (still) return
    const full = !deleting && length === phrase.length
    const timer = setTimeout(
      () => {
        if (full) setDeleting(true)
        else if (deleting && length === 0) {
          setDeleting(false)
          setIndex((index + 1) % phrases.length)
        } else setLength(length + (deleting ? -1 : 1))
      },
      full ? 2600 : deleting ? 28 : 60,
    )
    return () => clearTimeout(timer)
  }, [still, index, length, deleting, phrase])

  return { index, text: phrase.slice(0, length) }
}

export default function Hero() {
  const reduced = useReducedMotion() ?? false
  const [paused, setPaused] = useState(false)
  const still = reduced || paused
  const { index, text } = useTypewriter(still)

  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden border-b border-line">
      <HeroGraph active={reduced ? 3 : index} still={still} />
      <div className="relative mx-auto flex max-w-7xl flex-col px-5 pt-24 pb-[330px] sm:px-8 min-[900px]:min-h-[min(100svh,54rem)] min-[900px]:justify-center min-[900px]:pt-24 min-[900px]:pb-10">
        <div className="min-[900px]:max-w-[50%]">
          <p className="font-mono text-sm text-node">{profile.location}</p>
          <h1 className="mt-4 text-[clamp(3rem,7.5vw,6.5rem)] leading-[0.92] font-extrabold tracking-[-0.045em]">{profile.name}</h1>
          <p className="mt-5 text-xl font-semibold sm:text-2xl">{profile.title}</p>
          <p className="mt-2 max-w-lg text-lg text-muted">{profile.pitch}</p>

          <p className="mt-4 min-h-14 font-mono text-base sm:text-lg">
            <span className="sr-only">I build {phrases.join(', ')}.</span>
            <span aria-hidden="true">
              <span className="text-muted">I build </span>
              {reduced ? phrases.join(', ') : text}
              {!reduced && <span className="ml-1 inline-block h-[1.1em] w-0.5 translate-y-1 bg-accent" />}
            </span>
          </p>

          <div className="mt-3 flex flex-wrap gap-3">
            <a href="#work" className={primaryButton}>View work</a>
            <a href="#contact" className={secondaryButton}>Contact</a>
            {profile.resume ? (
              <a href={import.meta.env.BASE_URL + profile.resume} download className={secondaryButton}>Résumé</a>
            ) : (
              <button disabled className={`${secondaryButton} pointer-events-none border-dashed text-muted`}>
                Résumé coming soon
              </button>
            )}
          </div>
        </div>
      </div>
      {!reduced && (
        <button
          onClick={() => setPaused(!paused)}
          className="absolute right-4 bottom-3 min-h-11 cursor-pointer rounded-md bg-ground px-3 text-sm text-muted hover:text-ink"
        >
          {paused ? 'Play animation' : 'Pause animation'}
        </button>
      )}
    </section>
  )
}
