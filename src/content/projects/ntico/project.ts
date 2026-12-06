import type { ProjectData } from '../../projects'
import architectureEn from './architecture-en.svg'
import architectureFr from './architecture-fr.svg'

const project: ProjectData = {
  // Spec order: NTICO, OceENS, GUESS.ARC, then the Projets de cours newest first.
  order: 1,
  kind: 'internship',
  skills: ['python', 'sql', 'html-css-js', 'llm', 'rag', 'multi-agent'],
  stack: ['Flask', 'n8n', 'PostgreSQL', 'pgvector', 'SSE', 'WordPress API', 'Replicate'],
  // No repositoryUrl: the code belongs to NTICO and is not public.
  // No screenshot or logo either (no written agreement from the company): the
  // architecture is redrawn, one file per language since the diagram has words in it.
  imagesBeside: true,
  images: [{ id: 'architecture', src: { en: architectureEn, fr: architectureFr } }],
}

export default project
