import { useState, type ReactNode } from 'react'
import { Link, Navigate, useParams } from 'react-router'
import { proofCount, proofsOf, type Content, type Project } from '../content'
import { linkClass } from './ContactButtons'
import { ProofList } from './ProofList'
import { MAIN_ID, TopBar, type PageProps } from './TopBar'

const CARD = 'rounded-2xl border border-slate-200 dark:border-white/10'
// 80 % of the width of a computer screen.
const WIDE = 'mx-auto w-full px-6 lg:w-4/5 lg:px-0'

// The Fiche projet, at /projects/<id>.
export function ProjectPage(props: PageProps) {
  const { content } = props
  // useParams reads the variable parts of the URL: here the `:id` of /projects/:id.
  const { id } = useParams()
  const index = content.projects.findIndex((candidate) => candidate.id === id)

  // Unknown id: back to the home page. `replace` swaps the bad URL in the browser
  // history, so the Back button does not return to it.
  if (index === -1) return <Navigate to="/" replace />

  const project = content.projects[index]
  const count = content.projects.length
  const neighbours = {
    previous: content.projects[(index - 1 + count) % count],
    next: content.projects[(index + 1) % count],
  }

  return (
    <>
      <TopBar
        {...props}
        left={
          // Back to the Projects section of the home page, where the Visiteur came from.
          <Link to="/#projects" className={`text-sm font-semibold ${linkClass}`}>
            {content.ui.projects.backHome}
          </Link>
        }
      />
      {/* `key`: moving to another Fiche (through a Compétence) shows a fresh page,
          with its Compétences closed, instead of reusing the previous one. */}
      <ProjectDetails
        key={project.id}
        project={project}
        content={content}
        neighbours={neighbours}
      />
    </>
  )
}

type Neighbours = { previous: Project; next: Project }

// The title, a grey band of key facts, then one row per part (its name on the left).
// For some projects the images sit beside the rows; at the bottom, the previous and
// next projects.
function ProjectDetails({
  project,
  content,
  neighbours,
}: {
  project: Project
  content: Content
  neighbours: Neighbours
}) {
  const labels = content.ui.projects
  const beside = project.imagesBeside === true
  const rows: [string, ReactNode][] = [
    [labels.context, <p className="text-lg leading-relaxed">{project.context}</p>],
    [labels.role, <p className="text-lg leading-relaxed">{project.role}</p>],
    [labels.skills, <ProjectSkills project={project} content={content} />],
  ]
  if (project.stack.length > 0)
    rows.push([labels.stack, <Stack items={project.stack} label={labels.stack} />])
  rows.push([
    labels.result,
    <div className="flex flex-col gap-6">
      <p className="text-lg leading-relaxed">{project.result}</p>
      {!beside && <Images project={project} />}
    </div>,
  ])

  return (
    <main id={MAIN_ID} tabIndex={-1} className="flex scroll-mt-14 flex-col py-14 outline-none">
      <article>
        <header className={`${WIDE} flex flex-col gap-4 pb-10`}>
          <h1 className="text-5xl font-black tracking-tight text-slate-900 lg:text-6xl dark:text-white">
            {project.title}
          </h1>
          <p className="max-w-5xl text-xl leading-relaxed">{project.summary}</p>
        </header>

        <div className="border-y border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.03]">
          <div className={`${WIDE} flex flex-wrap items-center justify-between gap-6 py-8`}>
            <p className="text-3xl font-black text-slate-900 dark:text-white">
              {labels.kinds[project.kind]}
            </p>
            <p>
              <span className="block text-3xl font-black text-slate-900 dark:text-white">
                {project.skills.length}
              </span>
              <span className="mt-1 block text-sm text-slate-500 dark:text-slate-400">
                {labels.skillCount}
              </span>
            </p>
            <CodeLink project={project} labels={labels} />
          </div>
        </div>

        <div
          className={`${WIDE} ${
            beside ? 'grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-14' : ''
          }`}
        >
          <div className="flex flex-col divide-y divide-slate-200 dark:divide-white/10">
            {rows.map(([heading, body]) => (
              <section
                key={heading}
                className={`grid gap-3 py-8 ${
                  beside ? 'md:grid-cols-[11rem_1fr]' : 'md:grid-cols-[14rem_1fr]'
                }`}
              >
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">{heading}</h2>
                {body}
              </section>
            ))}
          </div>
          {beside && (
            <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start lg:py-8">
              <Images project={project} />
            </div>
          )}
        </div>
      </article>

      <div className={WIDE}>
        <NeighbourLinks neighbours={neighbours} labels={labels} />
      </div>
    </main>
  )
}

function Images({ project }: { project: Project }) {
  return project.images.map((image) => (
    <img
      key={image.src}
      src={image.src}
      alt={image.alt}
      // loading="lazy": the browser downloads the image only when it nears the screen.
      loading="lazy"
      decoding="async"
      className={`${CARD} w-full bg-white p-3`}
    />
  ))
}

function Stack({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full bg-slate-100 px-3.5 py-1.5 text-base text-slate-700 dark:bg-white/5 dark:text-slate-300"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

// The code link, without arrow: a plain button, or a note when the code is not public.
function CodeLink({ project, labels }: { project: Project; labels: Content['ui']['projects'] }) {
  return project.repositoryUrl ? (
    <a
      href={project.repositoryUrl}
      target="_blank"
      rel="noreferrer"
      className="inline-flex rounded-full bg-brand-600 px-5 py-2 text-base font-semibold text-white shadow-lg shadow-brand-600/20 transition motion-safe:hover:-translate-y-0.5 hover:bg-brand-700 dark:bg-brand-400 dark:text-slate-950 dark:hover:bg-brand-300"
    >
      {labels.repository}
    </a>
  ) : (
    <p className="rounded-full border border-slate-300 px-5 py-2 text-base text-slate-500 dark:text-slate-400 dark:border-white/15">
      {labels.codeNotPublic}
    </p>
  )
}

// The Compétences of the project. A click on one shows what else proves it: the
// project already open, and the Expérience it tells (NTICO), are left out.
function ProjectSkills({ project, content }: { project: Project; content: Content }) {
  const [active, setActive] = useState<string | null>(null)
  const labels = content.ui.projects
  const skills = content.skills.flatMap((group) => group.skills)
  const others = (skillId: string) => {
    const proofs = proofsOf(skillId, content)
    return {
      ...proofs,
      projects: proofs.projects.filter((other) => other.id !== project.id),
      experiences: proofs.experiences.filter((experience) => experience.projectId !== project.id),
    }
  }
  const activeSkill = skills.find((skill) => skill.id === active)
  const shown = activeSkill ? others(activeSkill.id) : null

  return (
    <div className="flex flex-col gap-4">
      <ul aria-label={labels.skills} className="flex flex-wrap gap-2">
        {project.skills.map((skillId) => {
          const skill = skills.find((candidate) => candidate.id === skillId)
          // An unknown id is reported by the content check; the page just skips it.
          if (!skill) return null
          const isActive = skill.id === active
          return (
            <li key={skill.id}>
              <button
                type="button"
                aria-expanded={isActive}
                onClick={() => setActive(isActive ? null : skill.id)}
                className={`rounded-full border px-3.5 py-1.5 text-base transition ${
                  isActive
                    ? 'border-brand-600 bg-brand-600 text-white dark:border-brand-500 dark:bg-brand-500 dark:text-slate-950'
                    : 'border-brand-600/30 text-slate-800 hover:border-brand-500 dark:border-brand-400/30 dark:text-slate-200'
                }`}
              >
                {skill.name}
              </button>
            </li>
          )
        })}
      </ul>
      {activeSkill && shown && (
        <div className="border-l-2 border-brand-500/40 pl-4 text-base">
          {proofCount(shown) === 0 ? (
            <p className="text-slate-500 dark:text-slate-400">{labels.onlyHere}</p>
          ) : (
            <>
              <p className="mb-1 text-slate-500 dark:text-slate-400">{labels.alsoProvenBy}</p>
              <ProofList proofs={shown} skillName={activeSkill.name} labels={content.ui} />
            </>
          )}
        </div>
      )}
    </div>
  )
}

// The previous and next projects, with a preview of each: its first image, or, without
// one, a light card with its title and summary.
function NeighbourLinks({
  neighbours,
  labels,
}: {
  neighbours: Neighbours
  labels: Content['ui']['projects']
}) {
  return (
    <nav className="mt-6 grid gap-6 border-t border-slate-200 pt-10 sm:grid-cols-2 dark:border-white/10">
      {(['previous', 'next'] as const).map((side) => {
        const other = neighbours[side]
        const image = other.images[0]
        return (
          <Link
            key={side}
            to={`/projects/${other.id}`}
            className={`group flex flex-col gap-2 ${side === 'next' ? 'sm:items-end sm:text-right' : ''}`}
          >
            {image ? (
              <div className={`${CARD} aspect-[16/7] w-full overflow-hidden bg-white`}>
                <img
                  src={image.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="size-full object-contain p-3 transition duration-500 motion-safe:group-hover:scale-105"
                />
              </div>
            ) : (
              <div
                className={`${CARD} flex aspect-[16/7] w-full flex-col justify-center gap-3 bg-slate-50 p-8 text-left transition group-hover:border-link-400 dark:bg-white/[0.03]`}
              >
                <span className="text-3xl font-black tracking-tight text-slate-900 group-hover:text-link-600 dark:text-white dark:group-hover:text-link-400">
                  {other.title}
                </span>
                <span className="line-clamp-2 text-base text-slate-500 dark:text-slate-400">
                  {other.summary}
                </span>
              </div>
            )}
            <span className="text-sm text-slate-500 dark:text-slate-400">{labels[side]}</span>
            {/* Without an image, the title is already in the preview: not written twice. */}
            {image && (
              <span className="text-2xl font-bold text-slate-900 group-hover:text-link-600 dark:text-white dark:group-hover:text-link-400">
                {other.title}
              </span>
            )}
          </Link>
        )
      })}
    </nav>
  )
}
