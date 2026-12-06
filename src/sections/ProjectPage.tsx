import { Link, Navigate, useParams } from 'react-router'
import type { Project, UiLabels } from '../content'

type ProjectPageProps = {
  projects: Project[]
  labels: UiLabels['projects']
}

// The Fiche projet, at /projects/<id>.
export function ProjectPage({ projects, labels }: ProjectPageProps) {
  // useParams reads the variable parts of the URL: here the `:id` of /projects/:id.
  const { id } = useParams()
  const project = projects.find((candidate) => candidate.id === id)

  // Unknown id: back to the home page. `replace` swaps the bad URL in the browser
  // history, so the Back button does not return to it.
  if (!project) return <Navigate to="/" replace />

  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-8 px-6 py-16">
      {/* Back to the Projects section of the home page, where the Visiteur came from. */}
      <Link to="/#projects" className="self-start font-semibold text-teal-700 hover:underline">
        <span aria-hidden="true">←</span> {labels.backHome}
      </Link>

      <header className="flex flex-col gap-2">
        <span className="text-sm font-semibold tracking-wide text-teal-600 uppercase">
          {labels.kinds[project.kind]}
        </span>
        <h1 className="text-4xl font-bold tracking-tight text-teal-900">{project.title}</h1>
      </header>

      <TextBlock heading={labels.context} text={project.context} />
      <TextBlock heading={labels.role} text={project.role} />

      <section aria-labelledby="stack-heading">
        <h2 id="stack-heading" className="mb-2 text-xl font-bold text-teal-900">
          {labels.stack}
        </h2>
        <ul aria-labelledby="stack-heading" className="flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li key={item} className="rounded-full bg-teal-50 px-3 py-1 text-sm text-teal-800">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <TextBlock heading={labels.result} text={project.result} />

      {project.images.map((image) => (
        <img key={image.src} src={image.src} alt={image.alt} className="w-full rounded-2xl" />
      ))}

      {project.repositoryUrl ? (
        <a
          href={project.repositoryUrl}
          target="_blank"
          rel="noreferrer"
          className="self-start rounded-full bg-teal-700 px-5 py-2 font-semibold text-white hover:bg-teal-800"
        >
          {labels.repository} <span aria-hidden="true">↗</span>
        </a>
      ) : (
        <p className="self-start rounded-full border border-slate-300 px-5 py-2 text-slate-600">
          {labels.codeNotPublic}
        </p>
      )}
    </article>
  )
}

function TextBlock({ heading, text }: { heading: string; text: string }) {
  return (
    <section>
      <h2 className="mb-2 text-xl font-bold text-teal-900">{heading}</h2>
      <p className="leading-relaxed text-slate-700">{text}</p>
    </section>
  )
}
