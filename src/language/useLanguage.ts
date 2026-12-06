import { useState } from 'react'
import { languages, type Language } from '../content'

const STORAGE_KEY = 'language'
const DEFAULT_LANGUAGE: Language = 'en'

// A type guard: when it returns true, TypeScript treats `value` as a Language.
function isLanguage(value: unknown): value is Language {
  return languages.includes(value as Language)
}

function readStoredLanguage(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return isLanguage(stored) ? stored : DEFAULT_LANGUAGE
  } catch {
    // Storage can be blocked (private mode, strict settings): fall back to English.
    return DEFAULT_LANGUAGE
  }
}

function storeLanguage(language: Language) {
  try {
    localStorage.setItem(STORAGE_KEY, language)
  } catch {
    // Not remembered, but the page still switches.
  }
}

// A hook is a function whose name starts with `use` and that can hold React state.
// This one returns the Langue d'affichage and a function to change it; the choice
// is kept in the browser (localStorage) for the next visit.
export function useLanguage() {
  // Passing a function to useState runs it only once, on the first render.
  const [language, setLanguageState] = useState<Language>(readStoredLanguage)

  const setLanguage = (next: Language) => {
    setLanguageState(next)
    storeLanguage(next)
  }

  return { language, setLanguage }
}
