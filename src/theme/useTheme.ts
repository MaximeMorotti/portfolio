import { useState } from 'react'

const STORAGE_KEY = 'theme'

export type Theme = 'light' | 'dark'

// The theme the browser asks for. `?.`: matchMedia may be missing; then the theme is light.
function systemPrefersDark(): boolean {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
}

function readTheme(): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'dark') return true
    if (stored === 'light') return false
  } catch {
    // Storage can be blocked (private mode, strict settings): follow the system.
  }
  return systemPrefersDark()
}

function storeTheme(dark: boolean) {
  try {
    localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light')
  } catch {
    // Not remembered, but the page still switches.
  }
}

// Light or dark: the system's choice on a first visit, then the Visiteur's, kept in
// the browser (localStorage) for the next visit, like the Langue d'affichage.
export function useTheme() {
  const [dark, setDark] = useState(readTheme)

  // The one way to change the theme: the button toggles it, the Guide sets it (#27).
  // Both store the choice for the next visit.
  const setTheme = (theme: Theme) => {
    setDark(theme === 'dark')
    storeTheme(theme === 'dark')
  }

  const toggleDark = () => setTheme(dark ? 'light' : 'dark')

  return { dark, toggleDark, setTheme }
}
