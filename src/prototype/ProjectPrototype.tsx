// Style FINAL, validé par Maxime : c'est le site qu'il voit avec npm run dev (ADR 0003).
// Toute fonction visible s'y branche (composant de src/sections/, textes dans src/content/).
// La Fiche projet validée par Maxime, sur /projects/<id>, sur 80 % de la
// largeur d'un écran de PC.
import { useState, type ReactNode } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import { proofsOf, type Content, type Project } from '../content'
import { skillNames, text, TopBar, useVariantLink, type VariantProps } from './shared'

// For these projects the text sits on the left and the chart on the right (Maxime's
// choice). The others keep the chart in the Résultat row.
// If kept, this becomes a field of each project.ts.
const CHART_ON_THE_RIGHT = ['ntico', 'guess-arc', 'tsa-project']

const LINK = 'text-sky-600 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300'
const CARD = 'rounded-2xl border border-slate-200 dark:border-white/10'
const WIDE = 'mx-auto w-full px-6 lg:w-4/5 lg:px-0'

export function ProjectPrototype({ content, ...props }: VariantProps) {
  // The prototype is drawn outside the site's <Routes>, where useParams finds nothing:
  // the id is read from the address instead (/projects/<id>).
  const id = useLocation().pathname.split('/')[2]
  const index = content.projects.findIndex((candidate) => candidate.id === id)
  if (index === -1) return <Navigate to="/" replace />
  const project = content.projects[index]
  const count = content.projects.length
  const neighbours = {
    previous: content.projects[(index - 1 + count) % count],
    next: content.projects[(index + 1) % count],
  }

  return (
    <div className="min-h-screen bg-white text-slate-700 dark:bg-[#0b1416] dark:text-slate-300">
      <TopBar {...props} left={<BackLink content={content} />} />
      {/* `key`: another project gives a fresh page, with no skill left open. */}
      <FinalProjectPage
        key={project.id}
        project={project}
        content={content}
        language={props.language}
        neighbours={neighbours}
      />
    </div>
  )
}

type PageProps = {
  project: Project
  content: Content
  language: VariantProps['language']
  neighbours: { previous: Project; next: Project }
}

// ---------------------------------------------------------------- The page

// The validated Fiche projet: the title, a grey band of key facts, then one row per part
// (its name on the left). For some projects the chart sits on the right of the rows;
// at the bottom, a preview of the previous and next projects.
function FinalProjectPage({ project, content, language, neighbours }: PageProps) {
  const labels = content.ui.projects
  const chartOnTheRight = CHART_ON_THE_RIGHT.includes(project.id)
  const facts = [
    { value: labels.kinds[project.kind], label: '' },
    { value: String(project.skills.length), label: text[language].skillCount },
  ]
  const rows: [string, ReactNode][] = [
    [labels.context, <p className="text-lg leading-relaxed">{project.context}</p>],
    [labels.role, <p className="text-lg leading-relaxed">{project.role}</p>],
    [labels.skills, <SkillChips project={project} content={content} language={language} />],
    [
      labels.result,
      <div className="flex flex-col gap-6">
        <p className="text-lg leading-relaxed">{project.result}</p>
        {!chartOnTheRight && <Images project={project} />}
      </div>,
    ],
  ]
  if (project.stack.length > 0) rows.splice(3, 0, [labels.stack, <StackChips project={project} />])

  return (
    <article className="flex flex-col py-14">
      <header className={`${WIDE} flex flex-col gap-4 pb-10`}>
        <h1 className="text-5xl font-black tracking-tight text-slate-900 lg:text-6xl dark:text-white">
          {project.title}
        </h1>
        <p className="max-w-5xl text-xl leading-relaxed">{project.summary}</p>
      </header>

      <div className="border-y border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.03]">
        <dl className={`${WIDE} flex flex-wrap justify-between gap-6 py-8`}>
          {facts.map((fact) => (
            <div key={fact.value}>
              <dt className="text-3xl font-black text-slate-900 dark:text-white">{fact.value}</dt>
              {fact.label && <dd className="mt-1 text-sm text-slate-500">{fact.label}</dd>}
            </div>
          ))}
          <div className="self-center">
            <CodeLink project={project} content={content} />
          </div>
        </dl>
      </div>

      <div
        className={`${WIDE} ${
          chartOnTheRight
            ? 'grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-14'
            : ''
        }`}
      >
        <div className="flex flex-col divide-y divide-slate-200 dark:divide-white/10">
          {rows.map(([heading, body]) => (
            <section
              key={heading}
              className={`grid gap-3 py-8 ${
                chartOnTheRight ? 'md:grid-cols-[11rem_1fr]' : 'md:grid-cols-[14rem_1fr]'
              }`}
            >
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{heading}</h2>
              {body}
            </section>
          ))}
        </div>
        {chartOnTheRight && (
          <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start lg:py-8">
            <Images project={project} />
          </div>
        )}
      </div>

      <div className={WIDE}>
        <Neighbours neighbours={neighbours} language={language} />
      </div>
    </article>
  )
}

// ---------------------------------------------------------------- Shared pieces

function BackLink({ content }: { content: Content }) {
  const to = useVariantLink()
  return (
    <Link to={to('/', '#projects')} className={`text-sm font-semibold ${LINK}`}>
      {content.ui.projects.backHome}
    </Link>
  )
}

function Images({ project }: { project: Project }) {
  return project.images.map((image) => (
    <img
      key={image.src}
      src={image.src}
      alt={image.alt}
      className={`${CARD} w-full bg-white p-3`}
    />
  ))
}

function StackChips({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {project.stack.map((item) => (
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

// The code link, without the arrow: a plain button, or a note when the code is private.
function CodeLink({ project, content }: { project: Project; content: Content }) {
  const labels = content.ui.projects
  return project.repositoryUrl ? (
    <a
      href={project.repositoryUrl}
      target="_blank"
      rel="noreferrer"
      className="inline-flex self-start rounded-full bg-teal-600 px-5 py-2 text-base font-semibold text-white shadow-lg shadow-teal-600/20 transition hover:-translate-y-0.5 hover:bg-teal-700 dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300"
    >
      {labels.repository}
    </a>
  ) : (
    <p className="self-start rounded-full border border-slate-300 px-5 py-2 text-base text-slate-500 dark:border-white/15">
      {labels.codeNotPublic}
    </p>
  )
}

// The project's skills. Clicking one shows what else proves it (the project itself, and
// the Expérience it tells, are left out).
function SkillChips({ project, content, language }: Omit<PageProps, 'neighbours'>) {
  const [active, setActive] = useState<string | null>(null)
  const names = skillNames(content)
  const to = useVariantLink()
  const others = (skill: string) => {
    const proofs = proofsOf(skill, content)
    return {
      projects: proofs.projects.filter((other) => other.id !== project.id),
      experiences: proofs.experiences.filter((experience) => experience.projectId !== project.id),
      guidedLabs: proofs.guidedLabs,
    }
  }
  const shown = active ? others(active) : null
  const empty =
    shown && shown.projects.length + shown.experiences.length + shown.guidedLabs.length === 0

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {project.skills.map((skill) => (
          <button
            key={skill}
            type="button"
            aria-pressed={active === skill}
            onClick={() => setActive(active === skill ? null : skill)}
            className={`rounded-full border px-3.5 py-1.5 text-base transition ${
              active === skill
                ? 'border-teal-500 bg-teal-500 text-white dark:text-slate-950'
                : 'border-teal-600/30 text-slate-800 hover:border-teal-500 dark:border-teal-400/30 dark:text-slate-200'
            }`}
          >
            {names.get(skill)}
          </button>
        ))}
      </div>
      {shown && (
        <div className="border-l-2 border-teal-500/40 pl-4 text-base">
          {empty ? (
            <p className="text-slate-500">{text[language].onlyHere}</p>
          ) : (
            <>
              <p className="mb-1 text-slate-500">{text[language].alsoProvenBy}</p>
              <ul className="flex flex-col gap-1">
                {shown.projects.map((other) => (
                  <li key={other.id}>
                    <Link to={to(`/projects/${other.id}`)} className={`font-semibold ${LINK}`}>
                      {other.title}
                    </Link>
                  </li>
                ))}
                {shown.experiences.map((experience) => (
                  <li key={experience.id}>
                    {experience.role} · {experience.company}
                  </li>
                ))}
                {shown.guidedLabs.map((lab) => (
                  <li key={lab.id}>
                    <a href={lab.repositoryUrl} className={LINK}>
                      {lab.name} ({content.ui.skills.guidedLab})
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  )
}

// Previous and next project, with a preview of each.
function Neighbours({
  neighbours,
  language,
}: {
  neighbours: PageProps['neighbours']
  language: VariantProps['language']
}) {
  const to = useVariantLink()
  return (
    <nav className="mt-6 grid gap-6 border-t border-slate-200 pt-10 sm:grid-cols-2 dark:border-white/10">
      {(['previous', 'next'] as const).map((side) => {
        const other = neighbours[side]
        return (
          <Link
            key={side}
            to={to(`/projects/${other.id}`)}
            className={`group flex flex-col gap-2 ${side === 'next' ? 'sm:items-end sm:text-right' : ''}`}
          >
            <Preview project={other} />
            <span className="text-sm text-slate-500">{text[language][side]}</span>
            {/* Without a chart, the title is already in the preview: not written twice. */}
            {other.images.length > 0 && (
              <span className="text-2xl font-bold text-slate-900 group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
                {other.title}
              </span>
            )}
          </Link>
        )
      })}
    </nav>
  )
}

// The preview of a project in the footer: its chart, or, when it has none, a light card
// with its title and summary (no coloured tile).
function Preview({ project }: { project: Project }) {
  const image = project.images[0]
  if (image)
    return (
      <div className={`${CARD} aspect-[16/7] w-full overflow-hidden bg-white`}>
        <img
          src={image.src}
          alt=""
          className="size-full object-contain p-3 transition duration-500 group-hover:scale-105"
        />
      </div>
    )
  return (
    <div
      className={`${CARD} flex aspect-[16/7] w-full flex-col justify-center gap-3 bg-slate-50 p-8 text-left transition group-hover:border-sky-400 dark:bg-white/[0.03]`}
    >
      <span className="text-3xl font-black tracking-tight text-slate-900 group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
        {project.title}
      </span>
      <span className="line-clamp-2 text-base text-slate-500">{project.summary}</span>
    </div>
  )
}
