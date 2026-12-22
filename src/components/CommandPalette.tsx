import { useState } from 'react'
import { Dialog } from './ui'

export type Command = { group: string; label: string; run: () => void }

export default function CommandPalette({ commands, onClose }: { commands: Command[]; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const words = query.toLowerCase().split(/\s+/)
  const results = commands.filter((command) => {
    const text = `${command.group} ${command.label}`.toLowerCase()
    return words.every((word) => text.includes(word))
  })

  function run(command: Command | undefined) {
    if (!command) return
    onClose()
    // Let the dialog close first, so scrolling and focus work on the page.
    setTimeout(command.run)
  }

  function move(step: number) {
    if (!results.length) return
    const next = (index + step + results.length) % results.length
    setIndex(next)
    document.getElementById(`command-${next}`)?.scrollIntoView({ block: 'nearest' })
  }

  return (
    <Dialog label="Command palette" onClose={onClose} className="mx-auto mt-[12svh] max-w-lg overflow-hidden">
      <input
        autoFocus
        role="combobox"
        aria-label="Search commands"
        aria-expanded="true"
        aria-controls="commands"
        aria-activedescendant={results.length ? `command-${index}` : undefined}
        placeholder="Jump to a section or change the theme"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setIndex(0)
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            move(event.key === 'ArrowDown' ? 1 : -1)
          } else if (event.key === 'Enter') {
            event.preventDefault()
            run(results[index])
          }
        }}
        className="w-full border-b border-line bg-transparent px-5 py-4 text-base -outline-offset-2 placeholder:text-muted"
      />
      <ul id="commands" role="listbox" aria-label="Commands" className="max-h-[50svh] overflow-y-auto p-2">
        {results.map((command, i) => (
          <li
            key={command.group + command.label}
            id={`command-${i}`}
            role="option"
            aria-selected={i === index}
            onPointerMove={() => setIndex(i)}
            onClick={() => run(command)}
            className="flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-md px-3 text-muted aria-selected:bg-accent aria-selected:text-on-accent"
          >
            <span className="font-semibold">{command.label}</span>
            <span className="text-sm">{command.group}</span>
          </li>
        ))}
      </ul>
      {!results.length && <p className="px-5 pb-5 text-muted">No match. Try "work", "theme" or "email".</p>}
    </Dialog>
  )
}
