/* eslint-disable react-refresh/only-export-components -- PROTOTYPE jetable */
// PROTOTYPE jetable — quatre versions de la Fiche projet, sur /projects/<id>?variant=E1|E2|E3|E4.
// Une version est un style : la version 1 de NTICO et la version 1 d'Océens se ressemblent.
// Toutes prennent 80 % de la largeur sur un écran de PC.
import { useState, type ReactNode } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import { proofsOf, type Content, type Project } from '../content'
import { ProjectThumb, skillNames, text, TopBar, useVariantLink, type VariantProps } from './shared'

export type ProjectStyle = 1 | 2 | 3 | 4

export const projectStyleNames: Record<ProjectStyle, string> = {
  1: 'Fiche éditoriale',
  2: 'Fiche visuelle',
  3: 'Étude de cas en lignes',
  4: 'Combinée (à valider)',
}

// Version 4: for these projects the text sits on the left and the chart on the right
// (Maxime's choice). The others keep the chart in the Résultat row, as in version 3.
// If kept, this becomes a field of each project.ts.
const CHART_ON_THE_RIGHT = ['ntico', 'guess-arc', 'tsa-project']

const LINK = 'text-sky-600 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300'
const CARD = 'rounded-2xl border border-slate-200 dark:border-white/10'
const WIDE = 'mx-auto w-full px-6 lg:w-4/5 lg:px-0'

export function ProjectPrototype({
  style,
  content,
  ...props
}: VariantProps & { style: ProjectStyle }) {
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
  const Page = { 1: EditorialPage, 2: VisualPage, 3: RowsPage, 4: CombinedPage }[style]

  return (
    <div className="min-h-screen bg-white text-slate-700 dark:bg-[#0b1416] dark:text-slate-300">
      <TopBar {...props} left={<BackLink content={content} />} />
      {/* `key`: another project gives a fresh page, with no skill left open. */}
      <Page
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

// ---------------------------------------------------------------- Version 1

// Version 1: a big title, then the story (context, role, result) on the left and a
// technical card that stays in view on the right.
function EditorialPage({ project, content, language, neighbours }: PageProps) {
  const labels = content.ui.projects
  return (
    <article className={`${WIDE} flex flex-col gap-14 py-14`}>
      <header className="flex max-w-5xl flex-col gap-4">
        <Kind project={project} content={content} />
        <h1 className="text-5xl font-black tracking-tight text-slate-900 lg:text-6xl dark:text-white">
          {project.title}
        </h1>
        <p className="text-xl leading-relaxed">{project.summary}</p>
      </header>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-16">
        <div className="flex flex-col gap-12">
          <Story index="01" heading={labels.context} body={project.context} />
          <Story index="02" heading={labels.role} body={project.role} />
          <Story index="03" heading={labels.result} body={project.result} />
          <Images project={project} />
        </div>
        <aside className={`${CARD} flex flex-col gap-8 p-6 lg:sticky lg:top-24 lg:self-start`}>
          <Block heading={labels.skills}>
            <SkillChips project={project} content={content} language={language} />
          </Block>
          <Stack project={project} content={content} />
          <CodeLink project={project} content={content} />
        </aside>
      </div>

      <Neighbours neighbours={neighbours} language={language} />
    </article>
  )
}

// ---------------------------------------------------------------- Version 2

// Version 2: the picture first, wide; then context, role and result in three cards side
// by side, the skills in a band, and the next projects as picture cards.
function VisualPage({ project, content, language, neighbours }: PageProps) {
  const labels = content.ui.projects
  return (
    <article className={`${WIDE} flex flex-col gap-12 py-10`}>
      <ProjectThumb project={project} className={`${CARD} aspect-[21/8] w-full`} />

      <header className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-end">
        <div className="flex flex-col gap-3">
          <Kind project={project} content={content} />
          <h1 className="text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            {project.title}
          </h1>
          <p className="text-xl leading-relaxed">{project.summary}</p>
        </div>
        <div className="flex flex-col gap-4 lg:items-end">
          <CodeLink project={project} content={content} />
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          [labels.context, project.context],
          [labels.role, project.role],
          [labels.result, project.result],
        ].map(([heading, body]) => (
          <section key={heading} className={`${CARD} p-6`}>
            <h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">{heading}</h2>
            <p className="text-base leading-relaxed">{body}</p>
          </section>
        ))}
      </div>

      <section className="grid gap-8 rounded-2xl bg-slate-50 p-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] dark:bg-white/[0.03]">
        <Block heading={labels.skills}>
          <SkillChips project={project} content={content} language={language} />
        </Block>
        <Stack project={project} content={content} />
      </section>

      {project.images.length > 1 && (
        <div className="grid gap-6 md:grid-cols-2">
          {project.images.slice(1).map((image) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              className={`${CARD} w-full bg-white p-3`}
            />
          ))}
        </div>
      )}

      <Neighbours neighbours={neighbours} language={language} withPictures />
    </article>
  )
}

// ---------------------------------------------------------------- Version 3

// Version 3: like the skills of the home page (F3): a grey band of key facts, then one
// row per part, its name on the left and its content across the rest of the width.
// Version 4: version 3, with the chart on the right for some projects, and the footer
// of version 2 (a preview of the previous and next projects).
function CombinedPage(props: PageProps) {
  return (
    <RowsPage {...props} chartOnTheRight={CHART_ON_THE_RIGHT.includes(props.project.id)} previews />
  )
}

function RowsPage({
  project,
  content,
  language,
  neighbours,
  chartOnTheRight = false,
  previews = false,
}: PageProps & { chartOnTheRight?: boolean; previews?: boolean }) {
  const labels = content.ui.projects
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
        <Neighbours neighbours={neighbours} language={language} withPictures={previews} />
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

function Kind({ project, content }: { project: Project; content: Content }) {
  return (
    <span className="text-sm font-semibold tracking-wider text-teal-600 uppercase dark:text-teal-300">
      {content.ui.projects.kinds[project.kind]}
    </span>
  )
}

function Story({ index, heading, body }: { index: string; heading: string; body: string }) {
  return (
    <section>
      <h2 className="mb-3 flex items-baseline gap-3 text-2xl font-bold text-slate-900 dark:text-white">
        <span className="font-mono text-sm text-teal-600 dark:text-teal-300">{index}</span>
        {heading}
      </h2>
      <p className="text-lg leading-relaxed">{body}</p>
    </section>
  )
}

function Block({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">{heading}</h2>
      {children}
    </section>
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

function Stack({ project, content }: { project: Project; content: Content }) {
  if (project.stack.length === 0) return null
  return (
    <Block heading={content.ui.projects.stack}>
      <StackChips project={project} />
    </Block>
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

// Previous and next project, in the same version (the link keeps ?variant=…).
function Neighbours({
  neighbours,
  language,
  withPictures = false,
}: {
  neighbours: PageProps['neighbours']
  language: VariantProps['language']
  withPictures?: boolean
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
            {withPictures && <Preview project={other} />}
            <span className="text-sm text-slate-500">{text[language][side]}</span>
            {/* Without a chart, the title is already in the preview: not written twice. */}
            {!(withPictures && other.images.length === 0) && (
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
