import { assembleExperiences } from './experiences'
import { en } from './locales/en'
import { fr } from './locales/fr'
import { assembleProjects, type ProjectData, type ProjectText } from './projects'
import type { Content, Language, LocaleContent } from './types'

export { languages } from './types'
export type { Content, Language, PageMeta, Profile, UiLabels } from './types'
export type { Project, ProjectKind } from './projects'
export type { Experience } from './experiences'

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
  return {
    ...locale,
    experiences: assembleExperiences(locale.experiences),
    projects: assembleProjects(projectFiles, language),
  }
}

const contentByLanguage: Record<Language, Content> = {
  en: assembleContent('en'),
  fr: assembleContent('fr'),
}

export function getContent(language: Language): Content {
  return contentByLanguage[language]
}
