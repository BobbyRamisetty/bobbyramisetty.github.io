import { motion, useScroll } from 'framer-motion'
import { useEffect, useState } from 'react'
import { profile, sections } from '../content'

function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const update = () => {
      const line = innerHeight * 0.4
      const atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4
      const passed = sections.filter(({ id }) => document.getElementById(id)!.getBoundingClientRect().top <= line)
      setActive(atEnd ? sections.at(-1)!.id : (passed.at(-1)?.id ?? ''))
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [])
  return active
}

const control = 'min-h-11 cursor-pointer rounded-md border border-line bg-raised px-3 text-sm hover:border-accent'

type Props = { dark: boolean; onToggleTheme: () => void; onOpenPalette: () => void }

export default function Nav({ dark, onToggleTheme, onOpenPalette }: Props) {
  const active = useActiveSection()
  const { scrollYProgress } = useScroll()
  const mac = /Mac|iPhone|iPad/.test(navigator.userAgent)

  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-line bg-ground">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-2 px-5 sm:px-8">
        <a href="#top" className="mr-auto py-2 font-bold whitespace-nowrap">{profile.name}</a>
        <nav aria-label="Sections" className="mr-3 hidden md:block">
          <ul className="flex">
            {sections.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className="block border-b-2 border-transparent px-3 py-2 text-muted hover:text-ink aria-[current]:border-accent aria-[current]:text-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button onClick={onOpenPalette} aria-haspopup="dialog" className={control}>
          <span className="md:hidden">Menu</span>
          <span className="hidden md:inline">
            Search <kbd className="ml-1 font-mono text-xs text-muted">{mac ? '⌘K' : 'Ctrl K'}</kbd>
          </span>
        </button>
        <button onClick={onToggleTheme} aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`} className={control}>
          {dark ? 'Light' : 'Dark'}
        </button>
      </div>
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-0.5 h-[3px] origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
      />
    </header>
  )
}
