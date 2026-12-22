import { motion } from 'framer-motion'
import { useEffect, useRef, type ReactNode } from 'react'

export const primaryButton =
  'inline-flex min-h-11 cursor-pointer items-center rounded-md bg-accent px-5 font-semibold text-on-accent hover:opacity-90'
export const secondaryButton =
  'inline-flex min-h-11 cursor-pointer items-center rounded-md border border-line bg-raised px-5 font-semibold hover:border-accent'

// Only position animates, so content stays visible even if the reveal never runs.
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ y: 28 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px' }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-32">
      <h2 id={`${id}-title`} className="text-5xl leading-none font-extrabold tracking-[-0.04em] sm:text-7xl">
        {title}
      </h2>
      <div className="mt-8 sm:mt-12">{children}</div>
    </section>
  )
}

export function Tags({ tags }: { tags: string[] }) {
  return (
    <ul aria-label="Technologies" className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-node">
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  )
}

// Native modal dialog: the browser handles focus trapping, Escape and focus return.
export function Dialog(props: { label: string; onClose: () => void; className: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      dialog?.close()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={props.label}
      onCancel={(event) => {
        event.preventDefault()
        props.onClose()
      }}
      onClick={(event) => event.target === ref.current && props.onClose()}
      className={`w-[calc(100%-2rem)] rounded-xl border border-line bg-raised text-ink backdrop:bg-black/60 ${props.className}`}
    >
      <motion.div initial={{ y: 12 }} animate={{ y: 0 }} transition={{ duration: 0.2 }}>
        {props.children}
      </motion.div>
    </dialog>
  )
}
