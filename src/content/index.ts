import { en } from './locales/en'
import { fr } from './locales/fr'
import type { Content, Language } from './types'

export type { Content, Language, Profile } from './types'

const contentByLanguage: Record<Language, Content> = { en, fr }

export function getContent(language: Language): Content {
  return contentByLanguage[language]
}
