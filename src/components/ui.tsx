import { motion, useIsPresent } from 'framer-motion'
import { useEffect, useRef, type ReactNode } from 'react'

const button =
  'inline-flex min-h-11 cursor-pointer items-center rounded-lg px-5 font-semibold transition duration-200 active:scale-[0.98]'
export const primaryButton = `${button} bg-accent text-on-accent hover:brightness-110`
export const secondaryButton = `${button} border border-line bg-raised hover:border-accent`

type SectionProps = { id: string; title: string; raised?: boolean; children: ReactNode }

// On laptops each section fills the screen below the 4rem nav, up to 50rem. Raised sections alternate with plain ones.
export function Section({ id, title, raised, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={raised ? 'border-y border-line bg-raised' : undefined}>
      <div className="mx-auto flex max-w-7xl flex-col justify-center px-5 py-16 sm:px-8 lg:min-h-[min(calc(100svh-4rem-2px),50rem)] lg:py-[clamp(1.5rem,5svh,4rem)]">
        <h2 id={`${id}-title`} className="text-4xl leading-none font-extrabold tracking-[-0.04em] sm:text-5xl">
          {title}
        </h2>
        <div className="mt-8 lg:mt-[clamp(1.25rem,4svh,2.5rem)]">{children}</div>
      </div>
    </section>
  )
}

export function Tags({ tags }: { tags: string[] }) {
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-2 text-sm">
      {tags.map((tag) => (
        <li key={tag} className="rounded-md bg-ground px-2.5 py-1">{tag}</li>
      ))}
    </ul>
  )
}

export function Chevron({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={`size-5 shrink-0 fill-none stroke-current ${className}`} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m7.5 4.5 5.5 5.5-5.5 5.5" />
    </svg>
  )
}

// Native modal dialog: the browser handles focus trapping and Escape.
// Wrap it in AnimatePresence so it can fade out before it unmounts.
export function Dialog(props: { label: string; onClose: () => void; className: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  const present = useIsPresent()

  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement as HTMLElement | null
    dialog?.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      dialog?.close()
      // The dialog has left the page by now, so the browser no longer returns focus itself.
      opener?.focus({ preventScroll: true })
    }
  }, [])

  return (
    <motion.dialog
      ref={ref}
      data-closing={!present || undefined}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.2, 0.7, 0.2, 1] } }}
      exit={{ opacity: 0, y: 12, transition: { duration: 0.15 } }}
      aria-label={props.label}
      onCancel={(event) => {
        event.preventDefault()
        props.onClose()
      }}
      onClick={(event) => event.target === ref.current && props.onClose()}
      className={`w-[calc(100%-2rem)] rounded-2xl border border-line bg-raised text-ink backdrop:bg-black/60 backdrop:transition-opacity backdrop:duration-200 data-closing:backdrop:opacity-0 starting:backdrop:opacity-0 ${props.className}`}
    >
      {props.children}
    </motion.dialog>
  )
}
