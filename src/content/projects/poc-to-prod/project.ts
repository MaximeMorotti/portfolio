import type { ProjectData } from '../../projects'
import resultsEn from './results-en.svg'
import resultsFr from './results-fr.svg'

const project: ProjectData = {
  // Spec order: NTICO, OceENS, GUESS.ARC, then the Projets de cours newest first.
  order: 4,
  kind: 'courseProject',
  stack: ['Python', 'scikit-learn', 'PyTorch', 'Hugging Face Transformers', 'pandas', 'uv'],
  repositoryUrl: 'https://github.com/MaximeMorotti/Poc_to_Prod_lab1',
  images: [{ id: 'results', src: { en: resultsEn, fr: resultsFr } }],
}

export default project
