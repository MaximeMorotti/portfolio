import type { ProjectData } from '../../projects'
import pipelineEn from './pipeline-en.svg'
import pipelineFr from './pipeline-fr.svg'

const project: ProjectData = {
  // Spec order: NTICO, OceENS, GUESS.ARC, then the Projets de cours newest first.
  order: 5,
  kind: 'courseProject',
  stack: [
    'Python',
    'Sentinel-2',
    'Sentinel Hub API',
    'NumPy',
    'SciPy',
    'Matplotlib',
    'folium',
    'Jupyter',
  ],
  repositoryUrl: 'https://github.com/MaximeMorotti/7_Continent',
  // The repository commits no image (notebook outputs are stripped): the pipeline is
  // redrawn here, one file per language since the diagram has words in it.
  images: [{ id: 'pipeline', src: { en: pipelineEn, fr: pipelineFr } }],
}

export default project
