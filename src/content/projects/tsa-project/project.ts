import type { ProjectData } from '../../projects'
import forecast from './forecast.webp'
import series from './series.webp'

const project: ProjectData = {
  // Spec order: NTICO, OceENS, GUESS.ARC, then the Projets de cours newest first.
  order: 4,
  kind: 'courseProject',
  skills: ['python'],
  stack: ['pandas', 'NumPy', 'SciPy', 'statsmodels', 'Prophet', 'Matplotlib', 'Jupyter'],
  repositoryUrl: 'https://github.com/MaximeMorotti/TSA-project',
  // Charts from the repository, with English labels: one file for both languages.
  imagesBeside: true,
  images: [
    { id: 'series', src: series },
    { id: 'forecast', src: forecast },
  ],
}

export default project
