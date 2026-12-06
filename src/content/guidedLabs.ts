// TP guidés: school work that followed step-by-step instructions. A TP guidé is never
// a Projet vitrine and has no Fiche projet: just a name and a link to its repository.
// It shows up only as a proof of the Compétences it lists. The names live in
// locales/en.ts and locales/fr.ts, keyed by the same id.
import type { SkillId } from './skills'

export type GuidedLabId = 'devops' | 'nlp-project' | 'mathutrice'

export type GuidedLabData = {
  repositoryUrl: string
  skills: SkillId[]
}

export type GuidedLabText = { name: string }

// A TP guidé ready to display in one language.
export type GuidedLab = { id: string; name: string; repositoryUrl: string; skills: string[] }

const guidedLabData: Record<GuidedLabId, GuidedLabData> = {
  devops: {
    repositoryUrl: 'https://github.com/MaximeMorotti/Devops',
    skills: ['docker', 'ci-cd'],
  },
  'nlp-project': {
    repositoryUrl: 'https://github.com/MaximeMorotti/NLP_Project',
    skills: ['python', 'machine-learning'],
  },
  mathutrice: {
    repositoryUrl: 'https://github.com/MaximeMorotti/MATHutrice',
    skills: ['python', 'llm'],
  },
}

export function assembleGuidedLabs(texts: Record<GuidedLabId, GuidedLabText>): GuidedLab[] {
  // Object.entries loses the key type (it gives plain strings): the cast restores it.
  return (Object.entries(guidedLabData) as [GuidedLabId, GuidedLabData][]).map(([id, data]) => ({
    ...data,
    ...texts[id],
    id,
  }))
}
