import { accents, useTheme, type ThemeChoice } from './theme'

const choices: ThemeChoice[] = ['system', 'light', 'dark']
const button =
  'min-h-11 cursor-pointer rounded-md border border-line bg-raised px-4 capitalize aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent'

// Temporary page for checking the theme tokens. The real sections replace it.
export default function App() {
  const { choice, setChoice, accent, setAccent } = useTheme()

  return (
    <main className="mx-auto max-w-5xl px-5 py-20">
      <p className="font-mono text-sm text-node">Hyderabad, India</p>
      <h1 className="mt-3 text-5xl font-bold tracking-tight sm:text-7xl">Bobby Ramisetty</h1>
      <p className="mt-4 text-xl text-muted">Python Full-Stack & GenAI Engineer</p>

      <div role="group" aria-label="Theme" className="mt-10 flex flex-wrap gap-2">
        {choices.map((name) => (
          <button key={name} className={button} aria-pressed={choice === name} onClick={() => setChoice(name)}>
            {name}
          </button>
        ))}
      </div>
      <div role="group" aria-label="Accent colour" className="mt-3 flex flex-wrap gap-2">
        {accents.map((name) => (
          <button key={name} className={button} aria-pressed={accent === name} onClick={() => setAccent(name)}>
            {name}
          </button>
        ))}
      </div>
    </main>
  )
}
