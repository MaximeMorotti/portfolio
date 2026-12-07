import { Link } from 'react-router'
import type { Experience, GuidedLab, Project, UiLabels } from '../content'
import { linkClass } from './ContactButtons'

export type Proofs = {
  projects: Project[]
  experiences: Experience[]
  guidedLabs: GuidedLab[]
}

type ProofListProps = {
  proofs: Proofs
  // The name of the Compétence, which names the list for screen readers.
  skillName: string
  labels: UiLabels
}

// What proves a Compétence: the Projets vitrine (to their Fiche), the Expériences (to
// their Fiche when they have one) and the TP guidés (to their repository: they have no
// Fiche), each followed by its nature.
export function ProofList({ proofs, skillName, labels }: ProofListProps) {
  return (
    <ul aria-label={skillName} className="flex flex-col gap-2 text-base">
      {proofs.projects.map((project) => (
        <li key={`project-${project.id}`}>
          <Link to={`/projects/${project.id}`} className={`font-semibold ${linkClass}`}>
            {project.title}
          </Link>
          <Kind text={labels.projects.kinds[project.kind]} />
        </li>
      ))}
      {proofs.experiences.map((experience) => (
        <li key={`experience-${experience.id}`}>
          {experience.projectId ? (
            <Link to={`/projects/${experience.projectId}`} className={`font-semibold ${linkClass}`}>
              {experienceName(experience)}
            </Link>
          ) : (
            <span className="text-slate-800 dark:text-slate-200">{experienceName(experience)}</span>
          )}
          <Kind text={labels.skills.experience} />
        </li>
      ))}
      {proofs.guidedLabs.map((lab) => (
        <li key={`lab-${lab.id}`}>
          <a href={lab.repositoryUrl} target="_blank" rel="noreferrer" className={linkClass}>
            {lab.name}
          </a>
          <Kind text={labels.skills.guidedLab} />
        </li>
      ))}
    </ul>
  )
}

function experienceName(experience: Experience) {
  return [experience.role, experience.company].filter(Boolean).join(' · ')
}

function Kind({ text }: { text: string }) {
  return <span className="text-slate-500 dark:text-slate-400"> · {text}</span>
}
