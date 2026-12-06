import type { Project, ProjectKind } from './projects'

// One shared shape for both languages: TypeScript refuses an English or French
// content file that misses a field.
export type Language = 'en' | 'fr'

export const languages: readonly Language[] = ['en', 'fr']

// What the browser tab and search engines show: <title> and <meta name="description">.
export type PageMeta = {
  title: string
  description: string
}

export type Profile = {
  name: string
  title: string
}

// Interface labels (buttons, menus): translated like the rest of the content.
export type UiLabels = {
  languageSwitch: {
    label: string
    // Record<Language, string>: an object with exactly one text per language ('en' and 'fr').
    options: Record<Language, string>
  }
  projects: {
    heading: string
    // The nature of a project as shown on its card: internship, Projet de semestre…
    kinds: Record<ProjectKind, string>
    context: string
    role: string
    stack: string
    result: string
    repository: string
    codeNotPublic: string
    backHome: string
  }
}

// What a locale file (locales/en.ts, locales/fr.ts) holds: everything but the
// Projets vitrine, which live in their own folders (see projects.ts).
export type LocaleContent = {
  meta: PageMeta
  profile: Profile
  ui: UiLabels
}

export type Content = LocaleContent & {
  projects: Project[]
}
