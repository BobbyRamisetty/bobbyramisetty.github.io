import { useEffect, useState } from 'react'

export type ThemeChoice = 'system' | 'light' | 'dark'
export const accents = ['thread', 'signal', 'violet'] as const
export type Accent = (typeof accents)[number]

const darkQuery = '(prefers-color-scheme: dark)'

function read(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null // storage can be blocked; the page still works without it
  }
}

function save(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
  } catch {
    // Not saved, but the choice still applies to this visit.
  }
}

// Call once, near the root. index.html applies the same rules before first paint.
export function useTheme() {
  const [choice, setChoice] = useState<ThemeChoice>(() => {
    const saved = read('theme')
    return saved === 'light' || saved === 'dark' ? saved : 'system'
  })
  const [accent, setAccent] = useState<Accent>(
    () => accents.find((name) => name === read('accent')) ?? 'thread',
  )

  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  useEffect(() => {
    const system = matchMedia(darkQuery)
    const apply = () => {
      const isDark = choice === 'system' ? system.matches : choice === 'dark'
      document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
      setDark(isDark)
    }
    apply()
    save('theme', choice === 'system' ? null : choice)
    system.addEventListener('change', apply)
    return () => system.removeEventListener('change', apply)
  }, [choice])

  useEffect(() => {
    document.documentElement.dataset.accent = accent
    save('accent', accent)
  }, [accent])

  return { dark, setChoice, accent, setAccent }
}
