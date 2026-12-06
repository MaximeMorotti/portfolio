import type { Experience, ExperienceId, ExperienceText } from './experiences'
import type { GuidedLab, GuidedLabId, GuidedLabText } from './guidedLabs'
import type { Project, ProjectKind } from './projects'
import type { SkillGroup, SkillTexts } from './skills'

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
    // The Compétences of a Fiche projet; each one opens the other projects that use it.
    skills: string
    // The other tools of the project, which are not Compétences.
    stack: string
    result: string
    repository: string
    codeNotPublic: string
    backHome: string
  }
  skills: {
    heading: string
    // One sentence telling the Visiteur to click a Compétence to see its proofs.
    intro: string
    // The nature of a proof that is not a Projet vitrine.
    experience: string
    guidedLab: string
  }
}

// What a locale file (locales/en.ts, locales/fr.ts) holds: everything but the
// Projets vitrine, which live in their own folders (see projects.ts), and the
// language-free data of the Expériences, Compétences and TP guidés (see
// experiences.ts, skills.ts, guidedLabs.ts).
export type LocaleContent = {
  meta: PageMeta
  profile: Profile
  experiences: Record<ExperienceId, ExperienceText>
  skills: SkillTexts
  guidedLabs: Record<GuidedLabId, GuidedLabText>
  ui: UiLabels
}

// The content of one language, ready to display.
export type Content = Omit<LocaleContent, 'experiences' | 'skills' | 'guidedLabs'> & {
  experiences: Experience[]
  projects: Project[]
  // The Compétences by group, in display order.
  skills: SkillGroup[]
  guidedLabs: GuidedLab[]
}
