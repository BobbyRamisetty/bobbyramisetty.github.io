import { AnimatePresence, MotionConfig } from 'framer-motion'
import { useEffect, useState } from 'react'
import About from './components/About'
import CommandPalette, { type Command } from './components/CommandPalette'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Impact from './components/Impact'
import Nav from './components/Nav'
import Skills from './components/Skills'
import Work from './components/Work'
import { profile, sections } from './content'
import { projects } from './projects'
import { accents, useTheme, type ThemeChoice } from './theme'

const accentLabels = { thread: 'Coral', signal: 'Blue', violet: 'Violet' }
const themes: ThemeChoice[] = ['system', 'light', 'dark']

export default function App() {
  const { dark, setChoice, accent, setAccent } = useTheme()
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [projectId, setProjectId] = useState<string | null>(null)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setProjectId(null)
        setPaletteOpen((open) => !open)
      }
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  const commands: Command[] = [
    ...sections.map(({ id, label }) => ({
      group: 'Go to',
      label,
      run: () => {
        location.hash = id
        document.getElementById(id)?.scrollIntoView()
      },
    })),
    ...projects.map(({ id, short }) => ({ group: 'Project', label: short, run: () => setProjectId(id) })),
    ...themes.map((name) => ({
      group: 'Theme',
      label: name[0]!.toUpperCase() + name.slice(1),
      run: () => setChoice(name),
    })),
    ...accents.map((name) => ({ group: 'Accent', label: accentLabels[name], run: () => setAccent(name) })),
    { group: 'Link', label: 'Email', run: () => void (location.href = `mailto:${profile.email}`) },
    { group: 'Link', label: 'LinkedIn', run: () => void (location.href = profile.linkedin) },
    { group: 'Link', label: 'GitHub', run: () => void (location.href = profile.github) },
  ]

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed top-2 left-2 z-30 -translate-y-20 rounded-md bg-accent px-4 py-3 text-on-accent focus:translate-y-0"
      >
        Skip to content
      </a>
      <Nav dark={dark} onToggleTheme={() => setChoice(dark ? 'light' : 'dark')} onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Impact />
        <Skills onOpenProject={setProjectId} />
        <Work openId={projectId} onOpen={setProjectId} onClose={() => setProjectId(null)} />
        <Contact />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-8">
          <p className="text-muted">{profile.name}, {profile.location}</p>
          <div role="group" aria-label="Accent colour" className="flex gap-2">
            {accents.map((name) => (
              <button
                key={name}
                aria-pressed={accent === name}
                onClick={() => setAccent(name)}
                className="min-h-11 cursor-pointer rounded-lg border border-line px-3 text-sm transition-colors duration-200 hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
              >
                {accentLabels[name]}
              </button>
            ))}
          </div>
        </div>
      </footer>
      <AnimatePresence>
        {paletteOpen && <CommandPalette commands={commands} onClose={() => setPaletteOpen(false)} />}
      </AnimatePresence>
    </MotionConfig>
  )
}
