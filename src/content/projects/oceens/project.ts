import type { ProjectData } from '../../projects'

const project: ProjectData = {
  // Spec order: NTICO, OceENS, GUESS.ARC, then the Projets de cours newest first.
  order: 2,
  kind: 'semesterProject',
  stack: [
    'Python',
    'FastAPI',
    'SQLModel',
    'SQLite',
    'Jinja2',
    'HTML/CSS/JS',
    'Microsoft Entra ID',
    'LLM',
    'Docker',
  ],
  repositoryUrl: 'https://github.com/EPF-MDE/OceENS',
  // Screenshots of the running platform: waiting for Maxime.
  images: [],
}

export default project
