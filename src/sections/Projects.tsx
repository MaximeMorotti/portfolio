import { Link } from 'react-router'
import type { Project, UiLabels } from '../content'

type ProjectsProps = {
  projects: Project[]
  labels: UiLabels['projects']
}

// The Projets vitrine as cards on the home page; each card opens its Fiche projet.
export function Projects({ projects, labels }: ProjectsProps) {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-5xl px-6 py-16"
    >
      <h2 id="projects-heading" className="mb-8 text-3xl font-bold text-teal-900">
        {labels.heading}
      </h2>
      <ul className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <li key={project.id}>
            <Link
              to={`/projects/${project.id}`}
              className="flex h-full flex-col gap-2 rounded-2xl border border-teal-100 p-6 transition hover:-translate-y-1 hover:border-teal-400 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-teal-700"
            >
              <span className="text-sm font-semibold tracking-wide text-teal-600 uppercase">
                {labels.kinds[project.kind]}
              </span>
              <h3 className="text-xl font-bold text-teal-900">{project.title}</h3>
              <p className="text-slate-700">{project.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
