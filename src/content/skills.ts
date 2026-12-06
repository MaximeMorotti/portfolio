// Compétences: the skills shown on the site, grouped as on the CV. A Compétence holds
// no list of proofs: the Projets vitrine (project.ts), Expériences (experiences.ts) and
// TP guidés (guidedLabs.ts) each list the Compétences they use, and the site works out
// the other direction (proofsOf). Deleting a project folder thus removes its proofs too.
// The names live in locales/en.ts and locales/fr.ts, keyed by the same ids.

// Display order of the groups: data and AI first, web skills after.
export const skillGroupIds = ['data', 'ai', 'programming', 'cloud', 'office'] as const

// `(typeof list)[number]` is the union of the list's values: 'data' | 'ai' | …
export type SkillGroupId = (typeof skillGroupIds)[number]

// Each Compétence and its group, in display order within the group.
// `satisfies` checks every entry has a known group while keeping the exact keys,
// so that `keyof typeof skillData` below is the union of the ids ('python' | 'sql' | …).
const skillData = {
  spark: { group: 'data' },
  airflow: { group: 'data' },
  'power-bi': { group: 'data' },
  'data-modelling': { group: 'data' },
  'machine-learning': { group: 'ai' },
  llm: { group: 'ai' },
  rag: { group: 'ai' },
  'multi-agent': { group: 'ai' },
  python: { group: 'programming' },
  sql: { group: 'programming' },
  vba: { group: 'programming' },
  'html-css-js': { group: 'programming' },
  gcp: { group: 'cloud' },
  azure: { group: 'cloud' },
  docker: { group: 'cloud' },
  kubernetes: { group: 'cloud' },
  linux: { group: 'cloud' },
  'ci-cd': { group: 'cloud' },
  'microsoft-365': { group: 'office' },
  'google-workspace': { group: 'office' },
} satisfies Record<string, { group: SkillGroupId }>

export type SkillId = keyof typeof skillData

// What a locale file holds: the name of every group and every Compétence.
// TypeScript refuses a locale file that forgets one.
export type SkillTexts = {
  groups: Record<SkillGroupId, string>
  names: Record<SkillId, string>
}

export type Skill = { id: string; name: string }

// A group ready to display, with its Compétences in order.
export type SkillGroup = { id: SkillGroupId; name: string; skills: Skill[] }

export function assembleSkills(texts: SkillTexts): SkillGroup[] {
  // Object.entries loses the key type (it gives plain strings): the cast restores it.
  const skills = Object.entries(skillData) as [SkillId, { group: SkillGroupId }][]
  return skillGroupIds.map((group) => ({
    id: group,
    name: texts.groups[group],
    skills: skills
      .filter(([, data]) => data.group === group)
      .map(([id]) => ({ id, name: texts.names[id] })),
  }))
}

// Anything that can prove a Compétence: it lists the ids of the Compétences it uses.
type Proof = { id: string; skills?: readonly string[] }

// The entries that prove a Compétence, in their display order.
// Generic types (<P, E, L>): the function gives back the same kind of entries it receives.
export function proofsOf<P extends Proof, E extends Proof, L extends Proof>(
  skillId: string,
  content: { projects: P[]; experiences: E[]; guidedLabs: L[] },
) {
  const uses = (entry: Proof) => entry.skills?.includes(skillId) ?? false
  return {
    projects: content.projects.filter(uses),
    experiences: content.experiences.filter(uses),
    guidedLabs: content.guidedLabs.filter(uses),
  }
}

// How many entries prove a Compétence, all kinds together.
export function proofCount(proofs: {
  projects: unknown[]
  experiences: unknown[]
  guidedLabs: unknown[]
}) {
  return proofs.projects.length + proofs.experiences.length + proofs.guidedLabs.length
}
