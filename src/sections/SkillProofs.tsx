import { useId, useState } from 'react'
import { Link } from 'react-router'
import type { Experience, GuidedLab, Project, Skill, UiLabels } from '../content'

export type Proofs = {
  projects: Project[]
  experiences: Experience[]
  guidedLabs: GuidedLab[]
}

type SkillProofsProps = {
  skill: Skill
  proofs: Proofs
  labels: UiLabels
}

// A Compétence. With proofs, it is a button that opens the list of what proves it;
// with none, it is plain text: nothing is claimed that cannot be checked.
export function SkillProofs({ skill, proofs, labels }: SkillProofsProps) {
  // useState keeps a value between two displays of the component: here, open or closed.
  const [open, setOpen] = useState(false)
  // useId gives an id unique on the page, to tie the button to its list.
  const buttonId = useId()
  const listId = useId()
  const count = proofs.projects.length + proofs.experiences.length + proofs.guidedLabs.length

  if (count === 0) {
    return <span className="inline-block rounded-full px-3 py-1 text-slate-600">{skill.name}</span>
  }

  return (
    <div className="flex flex-col gap-2">
      {/* aria-expanded tells screen readers whether the list is open; aria-controls names it. */}
      <button
        type="button"
        id={buttonId}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen(!open)}
        className="self-start rounded-full bg-teal-50 px-3 py-1 font-semibold text-teal-800 transition hover:bg-teal-100 focus-visible:outline-2 focus-visible:outline-teal-700 aria-expanded:bg-teal-700 aria-expanded:text-white"
      >
        {skill.name}
      </button>
      {/* Always in the page, so that aria-controls names an element; `hidden` keeps it out
          of sight and of screen readers while closed. */}
      <ul
        id={listId}
        aria-labelledby={buttonId}
        hidden={!open}
        className="flex flex-col gap-1 border-l-2 border-teal-200 pl-4 text-sm"
      >
        {proofs.projects.map((project) => (
          <li key={`project-${project.id}`}>
            <Link
              to={`/projects/${project.id}`}
              className="font-semibold text-teal-700 hover:underline"
            >
              {project.title}
            </Link>
            <Kind text={labels.projects.kinds[project.kind]} />
          </li>
        ))}
        {proofs.experiences.map((experience) => (
          <li key={`experience-${experience.id}`} className="text-slate-700">
            {/* An Expérience with a Fiche projet (NTICO) links to it. */}
            {experience.projectId ? (
              <Link
                to={`/projects/${experience.projectId}`}
                className="font-semibold text-teal-700 hover:underline"
              >
                {experienceName(experience)}
              </Link>
            ) : (
              experienceName(experience)
            )}
            <Kind text={labels.skills.experience} />
          </li>
        ))}
        {/* A TP guidé has no Fiche projet: its name links to its repository. */}
        {proofs.guidedLabs.map((lab) => (
          <li key={`lab-${lab.id}`}>
            <a
              href={lab.repositoryUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-teal-700 hover:underline"
            >
              {lab.name} <span aria-hidden="true">↗</span>
            </a>
            <Kind text={labels.skills.guidedLab} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function experienceName(experience: Experience) {
  return [experience.role, experience.company].filter(Boolean).join(' · ')
}

function Kind({ text }: { text: string }) {
  return <span className="text-slate-500"> · {text}</span>
}
