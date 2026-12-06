// Projets vitrine: one folder per project in src/content/projects/<id>/, holding
//   project.ts  the data that does not depend on the language (order, kind, Compétences,
//               stack, links, images)
//   en.ts, fr.ts  the texts, one file per language
//   images used by the Fiche projet
// There is no central list: Vite finds the folders at build time (import.meta.glob).
// Adding a folder adds the project; deleting it removes the project.
import type { SkillId } from './skills'
import { languages, type Language } from './types'

export type ProjectKind = 'internship' | 'semesterProject' | 'courseProject'

// What project.ts exports, written once for both languages.
export type ProjectData = {
  // Display order: the smallest number comes first.
  order: number
  kind: ProjectKind
  // The Compétences the project proves: ids from skills.ts ('python', 'rag'…).
  // SkillId only accepts a known id, so the editor flags a typo right away.
  skills: SkillId[]
  // The other tools, shown as they are written: those that are not Compétences.
  stack: string[]
  // `?` makes the field optional: no repositoryUrl means "code not public".
  repositoryUrl?: string
  // One or two images. `src` comes from an import (`import chart from './chart.svg'`),
  // so Vite copies the file and gives its final URL. An image with words in it
  // (a chart) gives one file per language: `src: { en: chartEn, fr: chartFr }`.
  // `A | B` is a union type: the value is either a text or an object.
  images: { id: string; src: string | Record<Language, string> }[]
  // true: on a computer screen, the Fiche projet puts the images beside the text (they
  // stay in view while scrolling). Otherwise they come under the Result.
  imagesBeside?: boolean
}

// What en.ts and fr.ts export.
export type ProjectText = {
  title: string
  // One sentence for the card on the home page.
  summary: string
  context: string
  role: string
  result: string
  // The description of each image, for screen readers, keyed by the image id.
  imageAlts: Record<string, string>
}

// A Projet vitrine ready to display in one language.
// `Omit<T, 'key'>` is the type T without that field; `A & B` (an intersection)
// has every field of A and every field of B. So a Project is the data and the text
// merged, with `images` replaced by images that carry their translated description.
export type Project = Omit<ProjectData, 'images'> &
  Omit<ProjectText, 'imageAlts'> & {
    id: string
    images: { src: string; alt: string }[]
  }

// The files found on disk, keyed by their path (e.g. './projects/oceens/en.ts').
export type ProjectFiles = {
  data: Record<string, ProjectData>
  texts: Record<string, ProjectText>
}

const FOLDER = /\/projects\/([^/]+)\/([^/]+)\.ts$/

// Pure function: it receives the files instead of reading them, so tests can give it
// made-up folders.
export function assembleProjects(files: ProjectFiles, language: Language): Project[] {
  const texts = new Map<string, ProjectText>()
  for (const [path, text] of Object.entries(files.texts)) {
    const match = FOLDER.exec(path)
    if (match && match[2] === language) texts.set(match[1], text)
  }

  const projects: Project[] = []
  for (const [path, data] of Object.entries(files.data)) {
    const id = FOLDER.exec(path)?.[1]
    const text = id === undefined ? undefined : texts.get(id)
    // A project with no text in this language is left out here;
    // checkProjectFiles reports the missing file.
    if (id === undefined || text === undefined) continue

    const { imageAlts, ...textWithoutAlts } = text
    projects.push({
      ...data,
      ...textWithoutAlts,
      id,
      images: data.images.map((image) => ({
        src: typeof image.src === 'string' ? image.src : image.src[language],
        alt: imageAlts[image.id] ?? '',
      })),
    })
  }

  return projects.sort((a, b) => a.order - b.order)
}

export type ProjectFileProblem =
  | { kind: 'missing-project-file'; path: string }
  | { kind: 'missing-image-alt'; path: string; image: string }

// Mistakes the content check cannot see once the projects are assembled: a folder
// missing one of its files (it would silently vanish from the site), or an image
// with no description (screen readers would skip it).
export function checkProjectFiles(files: ProjectFiles): ProjectFileProblem[] {
  const folders = new Map<string, Set<string>>()
  for (const path of [...Object.keys(files.data), ...Object.keys(files.texts)]) {
    const match = FOLDER.exec(path)
    if (!match) continue
    const names = folders.get(match[1]) ?? new Set<string>()
    names.add(match[2])
    folders.set(match[1], names)
  }

  const problems: ProjectFileProblem[] = []
  for (const [id, names] of [...folders].sort(([a], [b]) => a.localeCompare(b))) {
    for (const name of ['project', ...languages]) {
      if (!names.has(name))
        problems.push({ kind: 'missing-project-file', path: `projects/${id}/${name}.ts` })
    }
  }

  for (const [dataPath, data] of Object.entries(files.data)) {
    const id = FOLDER.exec(dataPath)?.[1]
    for (const language of languages) {
      const text = files.texts[`./projects/${id}/${language}.ts`]
      if (!text) continue
      for (const image of data.images) {
        if (!text.imageAlts[image.id]?.trim()) {
          problems.push({
            kind: 'missing-image-alt',
            path: `projects/${id}/${language}.ts`,
            image: image.id,
          })
        }
      }
    }
  }

  return problems
}
