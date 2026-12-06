import type { ProjectData } from '../../projects'

const project: ProjectData = {
  // Spec order: NTICO, OceENS, GUESS.ARC, then the Projets de cours newest first.
  order: 2,
  kind: 'semesterProject',
  // The team built the data model (data-modelling), the site and its deployment.
  skills: ['python', 'sql', 'html-css-js', 'data-modelling', 'llm', 'docker'],
  stack: ['FastAPI', 'SQLModel', 'SQLite', 'Jinja2', 'Microsoft Entra ID'],
  repositoryUrl: 'https://github.com/EPF-MDE/OceENS',
  // Screenshots of the running platform: waiting for Maxime.
  images: [],
}

export default project
