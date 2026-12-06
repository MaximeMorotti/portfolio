import { Link } from 'react-router'
import type { Content, Project } from '../content'
import { Section } from './Section'

type ProjectsProps = {
  content: Content
  // The Compétence chosen in the Skills section: the cards that prove it stand out.
  activeSkill: string | null
}

// The Projets vitrine in cards, in the order of their data; each opens its Fiche projet.
export function Projects({ content, activeSkill }: ProjectsProps) {
  return (
    <Section id="projects" index="05" heading={content.ui.projects.heading}>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {content.projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            content={content}
            highlighted={activeSkill !== null && project.skills.some((id) => id === activeSkill)}
          />
        ))}
      </div>
    </Section>
  )
}

function ProjectCard({
  project,
  content,
  highlighted,
}: {
  project: Project
  content: Content
  highlighted: boolean
}) {
  const names = new Map(
    content.skills.flatMap((group) => group.skills.map((skill) => [skill.id, skill.name])),
  )
  const image = project.images[0]
  return (
    <Link
      to={`/projects/${project.id}`}
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-slate-900 ${
        highlighted
          ? 'border-brand-500 ring-2 ring-brand-500/40'
          : 'border-slate-200 dark:border-white/10'
      }`}
    >
      {/* The project's picture, or a coloured tile with its title when it has none. */}
      <div className="aspect-[16/9] overflow-hidden bg-gradient-to-br from-brand-500 to-brand-deep dark:from-brand-700 dark:to-slate-900">
        {image ? (
          <img
            src={image.src}
            alt=""
            className="size-full bg-white object-contain p-3 transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            aria-hidden="true"
            className="grid size-full place-items-center text-4xl font-black tracking-tight text-white/90 transition duration-500 group-hover:scale-110"
          >
            {project.title}
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="text-xs font-semibold tracking-wider text-brand-600 uppercase dark:text-brand-300">
          {content.ui.projects.kinds[project.kind]}
        </span>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{project.title}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400">{project.summary}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-700 dark:bg-white/5 dark:text-slate-300"
            >
              {names.get(skill)}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
