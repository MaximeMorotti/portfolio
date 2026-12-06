import { getContent } from '.'
import { assembleProjects, checkProjectFiles, type ProjectData, type ProjectText } from './projects'

// Made-up project folders, shaped like what Vite's import.meta.glob finds on disk:
// one entry per file, keyed by its path.
const data = (order: number): ProjectData => ({
  order,
  kind: 'courseProject',
  skills: ['python'],
  stack: [],
  images: [],
})

const text = (title: string): ProjectText => ({
  title,
  summary: `${title} summary`,
  context: `${title} context`,
  role: `${title} role`,
  result: `${title} result`,
  imageAlts: {},
})

describe('Projets vitrine discovered from their folders', () => {
  it('lists them in the order set by their data, not by folder name', () => {
    const projects = assembleProjects(
      {
        data: {
          './projects/alpha/project.ts': data(3),
          './projects/beta/project.ts': data(1),
          './projects/gamma/project.ts': data(2),
        },
        texts: {
          './projects/alpha/en.ts': text('Alpha'),
          './projects/beta/en.ts': text('Beta'),
          './projects/gamma/en.ts': text('Gamma'),
        },
      },
      'en',
    )

    expect(projects.map((project) => project.title)).toEqual(['Beta', 'Gamma', 'Alpha'])
  })

  it('uses the folder name as the project id', () => {
    const [project] = assembleProjects(
      {
        data: { './projects/my-project/project.ts': data(1) },
        texts: { './projects/my-project/fr.ts': text('Mon projet') },
      },
      'fr',
    )

    expect(project.id).toBe('my-project')
  })

  it('reads the text of the requested language only', () => {
    const projects = assembleProjects(
      {
        data: { './projects/alpha/project.ts': data(1) },
        texts: {
          './projects/alpha/en.ts': text('Alpha'),
          './projects/alpha/fr.ts': text('Alpha FR'),
        },
      },
      'fr',
    )

    expect(projects.map((project) => project.title)).toEqual(['Alpha FR'])
  })

  it('leaves out a project with no text in that language (the content check reports it)', () => {
    const projects = assembleProjects(
      {
        data: { './projects/alpha/project.ts': data(1) },
        texts: { './projects/alpha/en.ts': text('Alpha') },
      },
      'fr',
    )

    expect(projects).toEqual([])
  })

  it('pairs each image with its translated description', () => {
    const [project] = assembleProjects(
      {
        data: {
          './projects/alpha/project.ts': {
            ...data(1),
            images: [{ id: 'chart', src: '/chart.svg' }],
          },
        },
        texts: {
          './projects/alpha/en.ts': { ...text('Alpha'), imageAlts: { chart: 'A chart' } },
        },
      },
      'en',
    )

    expect(project.images).toEqual([{ src: '/chart.svg', alt: 'A chart' }])
  })
})

describe('an image with text in it', () => {
  it('can have one file per language', () => {
    const files = {
      data: {
        './projects/alpha/project.ts': {
          ...data(1),
          images: [{ id: 'chart', src: { en: '/chart-en.svg', fr: '/chart-fr.svg' } }],
        },
      },
      texts: {
        './projects/alpha/en.ts': { ...text('Alpha'), imageAlts: { chart: 'A chart' } },
        './projects/alpha/fr.ts': { ...text('Alpha'), imageAlts: { chart: 'Un graphique' } },
      },
    }

    expect(assembleProjects(files, 'en')[0].images).toEqual([
      { src: '/chart-en.svg', alt: 'A chart' },
    ])
    expect(assembleProjects(files, 'fr')[0].images).toEqual([
      { src: '/chart-fr.svg', alt: 'Un graphique' },
    ])
  })
})

describe('project folders check', () => {
  it('finds nothing wrong in a complete folder', () => {
    expect(
      checkProjectFiles({
        data: { './projects/alpha/project.ts': data(1) },
        texts: { './projects/alpha/en.ts': text('Alpha'), './projects/alpha/fr.ts': text('Alpha') },
      }),
    ).toEqual([])
  })

  it('reports a missing data or text file', () => {
    expect(
      checkProjectFiles({
        data: { './projects/alpha/project.ts': data(1) },
        texts: { './projects/beta/en.ts': text('Beta'), './projects/beta/fr.ts': text('Beta') },
      }),
    ).toEqual([
      { kind: 'missing-project-file', path: 'projects/alpha/en.ts' },
      { kind: 'missing-project-file', path: 'projects/alpha/fr.ts' },
      { kind: 'missing-project-file', path: 'projects/beta/project.ts' },
    ])
  })

  it('reports an image with no description', () => {
    expect(
      checkProjectFiles({
        data: {
          './projects/alpha/project.ts': { ...data(1), images: [{ id: 'chart', src: '/c.svg' }] },
        },
        texts: {
          './projects/alpha/en.ts': { ...text('Alpha'), imageAlts: { chart: 'A chart' } },
          './projects/alpha/fr.ts': { ...text('Alpha'), imageAlts: { results: 'Typo' } },
        },
      }),
    ).toEqual([{ kind: 'missing-image-alt', path: 'projects/alpha/fr.ts', image: 'chart' }])
  })
})

describe('the real Projets vitrine', () => {
  it('come in the spec order: NTICO, the Projets de semestre, then the Projets de cours newest first', () => {
    const ids = getContent('en').projects.map((project) => project.id)

    expect(ids).toEqual(['ntico', 'oceens', 'guess-arc', 'tsa-project', '7th-continent'])
  })
})

describe('the NTICO Fiche projet', () => {
  const ntico = (language: 'en' | 'fr') =>
    getContent(language).projects.find((project) => project.id === 'ntico')

  it('is an internship whose code is not public', () => {
    expect(ntico('en')?.kind).toBe('internship')
    expect(ntico('en')?.repositoryUrl).toBeUndefined()
  })

  it('shows the architecture diagram drawn in each language, with a description', () => {
    const [en] = ntico('en')?.images ?? []
    const [fr] = ntico('fr')?.images ?? []

    expect(en.alt).toMatch(/n8n/)
    expect(fr.alt).toMatch(/n8n/)
    expect(en.src).not.toBe(fr.src)
  })
})
