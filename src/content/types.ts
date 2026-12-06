import type { Experience, ExperienceId, ExperienceText } from './experiences'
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
  experiences: {
    heading: string
    // The unit after a duration: "1 month", "5 months".
    month: string
    months: string
    // The link from an Expérience to its Fiche projet.
    projectLink: string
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
// Projets vitrine, which live in their own folders (see projects.ts), and the
// language-free data of the Expériences (see experiences.ts).
export type LocaleContent = {
  meta: PageMeta
  profile: Profile
  experiences: Record<ExperienceId, ExperienceText>
  ui: UiLabels
}

// The content of one language, ready to display.
export type Content = Omit<LocaleContent, 'experiences'> & {
  experiences: Experience[]
  projects: Project[]
}
