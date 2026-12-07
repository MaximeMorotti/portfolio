import type { ProjectData } from '../../projects'
import pipeline from './pipeline.webp'

const project: ProjectData = {
  // Spec order: NTICO, OceENS, GUESS.ARC, then the Projets de cours newest first.
  order: 3,
  kind: 'semesterProject',
  skills: ['python', 'machine-learning', 'ci-cd'],
  stack: [
    'sentence-transformers',
    'Knowledge graph',
    'GRU',
    'MediaWiki API',
    'pytest',
    'GitHub Actions',
  ],
  repositoryUrl: 'https://github.com/EPF-MDE/GUESS.ARC',
  // The team's diagram, taken from the repository. Kept in French on both versions of
  // the site: the client is French, so the source is shown as it is.
  imagesBeside: true,
  images: [{ id: 'pipeline', src: pipeline }],
}

export default project
