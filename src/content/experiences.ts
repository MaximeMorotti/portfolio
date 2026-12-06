// Expériences: the jobs Maxime really held. The data that does not depend on the
// language (dates, link to a Fiche projet) is written once, here; the texts live in
// locales/en.ts and locales/fr.ts, keyed by the same id.
import type { SkillId } from './skills'

// A union of the known ids. Locale files use `Record<ExperienceId, ExperienceText>`,
// so TypeScript refuses a locale file that forgets an Expérience or adds an unknown one.
export type ExperienceId = 'ntico' | 'colas' | 'tutoring'

export type ExperienceData = {
  // ISO dates: a day ('2025-08-01') or, when only the month is known, a month ('2023-06').
  // No dates (an ongoing side job): the text's `period` says when instead.
  dates?: { start: string; end: string }
  // The id of the Fiche projet that tells this Expérience in detail (NTICO).
  projectId?: string
  // The Compétences this Expérience proves (ids from skills.ts). An Expérience with a
  // Fiche projet leaves them to its Fiche, so that a proof is not shown twice.
  skills?: SkillId[]
}

export type ExperienceText = {
  role: string
  company?: string
  // One line on what the company does, for a Visiteur who does not know it.
  companyDescription?: string
  place?: string
  // When there are no dates, e.g. "Alongside my studies".
  period?: string
  // A sentence on how the work was done (alone, supervised…), before the highlights.
  summary?: string
  highlights: string[]
}

// An Expérience ready to display in one language.
export type Experience = ExperienceData & ExperienceText & { id: string }

export const experienceData: Record<ExperienceId, ExperienceData> = {
  // The real dates, validated by Maxime. The CVs show a shortened « Sep. 2025 – Jan. 2026 »
  // on purpose: the site shows the exact ones.
  ntico: { dates: { start: '2025-08-01', end: '2026-01-09' }, projectId: 'ntico' },
  colas: { dates: { start: '2023-06', end: '2023-07' } },
  tutoring: {},
}

export function assembleExperiences(texts: Record<ExperienceId, ExperienceText>): Experience[] {
  // Object.entries loses the key type (it gives plain strings): the cast restores it.
  return (Object.entries(experienceData) as [ExperienceId, ExperienceData][]).map(([id, data]) => ({
    ...data,
    ...texts[id],
    id,
  }))
}
