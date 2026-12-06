import type { ProjectData } from '../../projects'
import pipeline from './pipeline.png'

const project: ProjectData = {
  // Spec order: NTICO, OceENS, GUESS.ARC, then the Projets de cours newest first.
  order: 3,
  kind: 'semesterProject',
  stack: ['Python', 'MediaWiki API', 'pytest', 'GitHub Actions', 'GRU'],
  repositoryUrl: 'https://github.com/EPF-MDE/GUESS.ARC',
  // The team's diagram, taken from the repository. It exists in French only.
  images: [{ id: 'pipeline', src: pipeline }],
}

export default project
