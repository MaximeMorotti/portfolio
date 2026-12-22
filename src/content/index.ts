import { contact } from './contact'
import { assembleExperiences } from './experiences'
import { assembleGuidedLabs } from './guidedLabs'
import { en } from './locales/en'
import { fr } from './locales/fr'
import { assembleProjects, type ProjectData, type ProjectText } from './projects'
import { assembleSkills } from './skills'
import type { Content, Language, LocaleContent } from './types'
// Vite turns an imported image into its final URL (cropped and compressed for the web).
import photo from './photo.webp'

export { maxQuestionLength } from './guide'
export { languages } from './types'
export type {
  Contact,
  Content,
  Degree,
  Education,
  Engagement,
  Interest,
  Language,
  PageMeta,
  Highlight,
  Profile,
  SpokenLanguage,
  UiLabels,
} from './types'
export type { Project, ProjectKind } from './projects'
export type { Experience } from './experiences'
export type { GuidedLab } from './guidedLabs'
export type { Skill, SkillGroup } from './skills'
export { proofCount, proofsOf } from './skills'

const localeByLanguage: Record<Language, LocaleContent> = { en, fr }

// import.meta.glob is a Vite feature: at build time it finds every file matching the
// pattern and imports it. `eager: true` imports them right away, `import: 'default'`
// keeps only each file's `export default`. Result: { './projects/<id>/project.ts': data, … }.
export const projectFiles = {
  data: import.meta.glob<ProjectData>('./projects/*/project.ts', {
    eager: true,
    import: 'default',
  }),
  texts: import.meta.glob<ProjectText>('./projects/*/{en,fr}.ts', {
    eager: true,
    import: 'default',
  }),
}

function assembleContent(language: Language): Content {
  const locale = localeByLanguage[language]
  const { photoAlt, ...profile } = locale.profile
  return {
    ...locale,
    profile: { ...profile, photo: { src: photo, alt: photoAlt } },
    experiences: assembleExperiences(locale.experiences),
    projects: assembleProjects(projectFiles, language),
    skills: assembleSkills(locale.skills),
    guidedLabs: assembleGuidedLabs(locale.guidedLabs),
    contact,
  }
}

const contentByLanguage: Record<Language, Content> = {
  en: assembleContent('en'),
  fr: assembleContent('fr'),
}

export function getContent(language: Language): Content {
  return contentByLanguage[language]
}
