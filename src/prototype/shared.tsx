/* eslint-disable react-refresh/only-export-components -- PROTOTYPE jetable */
// PROTOTYPE jetable (branche prototype/style-portfolio) : ne pas fusionner dans main.
// Les textes en dur ici (libellés, chiffres clés) iront dans src/content/ si le style est retenu.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { proofsOf, type Content, type Experience, type Language, type Project } from '../content'

export type VariantProps = {
  content: Content
  language: Language
  setLanguage: (language: Language) => void
  dark: boolean
  toggleDark: () => void
}

export const sections = [
  { id: 'about', en: 'About', fr: 'À propos' },
  { id: 'experience', en: 'Experience', fr: 'Expériences' },
  { id: 'projects', en: 'Projects', fr: 'Projets' },
  { id: 'skills', en: 'Skills', fr: 'Compétences' },
  { id: 'education', en: 'Education', fr: 'Formation' },
  { id: 'engagements', en: 'Volunteering', fr: 'Engagements' },
] as const

export const text = {
  en: {
    cv: 'Download CV',
    seeProjects: 'See my projects',
    menu: 'Menu',
    theme: 'Switch theme',
    hoverSkill: 'Hover or focus a skill to see what proves it.',
    provenBy: 'Proven by',
    noProof: 'Listed on the CV, no project on the site yet.',
    lookingShort: 'Open to a 6-month internship · Feb 2027',
    previous: 'Previous project',
    next: 'Next project',
    alsoProvenBy: 'Also proven by',
    onlyHere: 'Only proven by this project for now.',
    skillCount: 'skills',
  },
  fr: {
    cv: 'Télécharger le CV',
    seeProjects: 'Voir mes projets',
    menu: 'Menu',
    theme: 'Changer de thème',
    hoverSkill: 'Survolez une compétence pour voir ce qui la prouve.',
    provenBy: 'Prouvée par',
    noProof: 'Sur le CV, pas encore de projet sur le site.',
    lookingShort: 'Stage de 6 mois · février 2027',
    previous: 'Projet précédent',
    next: 'Projet suivant',
    alsoProvenBy: 'Aussi prouvée par',
    onlyHere: 'Prouvée par ce seul projet pour l’instant.',
    skillCount: 'compétences',
  },
}

export const figures = {
  en: [
    { value: '25 min', label: 'for a full article draft, instead of a morning' },
    { value: '5', label: 'AI agents in production at NTICO' },
    { value: '16.35/20', label: '4th-year average (4.0 GPA)' },
    { value: '925', label: 'TOEIC score' },
    { value: '15+', label: 'years of competitive judo' },
  ],
  fr: [
    { value: '25 min', label: "pour un premier jet d'article, au lieu d'une matinée" },
    { value: '5', label: 'agents IA en production chez NTICO' },
    { value: '16,35/20', label: 'moyenne de 4e année (4,0 GPA)' },
    { value: '925', label: 'au TOEIC' },
    { value: '15+', label: 'ans de judo en compétition' },
  ],
}

export const links = {
  linkedin: 'https://www.linkedin.com/in/maxime-morotti',
  github: 'https://github.com/MaximeMorotti',
}

// The name, letter by letter, each one rising a little after the previous.
export function AnimatedName({
  name,
  className,
  stacked = false,
}: {
  name: string
  className?: string
  // One word per line ("Maxime" / "Morotti"), so the name is never cut in the middle.
  stacked?: boolean
}) {
  if (stacked) {
    const words = name.split(' ')
    // Where each word starts in the full name, so the delays follow on from one word to the next.
    const starts = words.map((_, index) =>
      words.slice(0, index).reduce((total, word) => total + word.length + 1, 0),
    )
    return (
      <span className={className} aria-label={name}>
        {words.map((word, wordIndex) => (
          <span key={word} className="block" aria-hidden="true">
            {[...word].map((letter, index) => (
              <span
                key={index}
                className="proto-letter"
                style={{ animationDelay: `${(starts[wordIndex] + index) * 40}ms` }}
              >
                {letter}
              </span>
            ))}
          </span>
        ))}
      </span>
    )
  }
  return (
    <span className={className} aria-label={name}>
      {[...name].map((letter, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="proto-letter"
          style={{ animationDelay: `${index * 40}ms` }}
        >
          {letter === ' ' ? ' ' : letter}
        </span>
      ))}
    </span>
  )
}

// Fades a block in when it scrolls into view.
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

export function LanguageToggle({
  language,
  setLanguage,
}: Pick<VariantProps, 'language' | 'setLanguage'>) {
  return (
    <div className="inline-flex overflow-hidden rounded-full border border-teal-600/40 text-xs font-semibold dark:border-teal-400/40">
      {(['en', 'fr'] as const).map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === language}
          onClick={() => setLanguage(option)}
          className={
            option === language
              ? 'bg-teal-600 px-3 py-1 text-white dark:bg-teal-400 dark:text-slate-950'
              : 'px-3 py-1 text-teal-700 hover:bg-teal-50 dark:text-teal-300 dark:hover:bg-white/5'
          }
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

export function ThemeToggle({
  dark,
  toggleDark,
  label,
}: {
  dark: boolean
  toggleDark: () => void
  label: string
}) {
  return (
    <button
      type="button"
      onClick={toggleDark}
      aria-label={label}
      title={label}
      className="grid size-8 place-items-center rounded-full border border-teal-600/40 text-teal-700 transition hover:rotate-12 hover:bg-teal-50 dark:border-teal-400/40 dark:text-teal-300 dark:hover:bg-white/5"
    >
      {dark ? '☾' : '☀'}
    </button>
  )
}

// The links between prototype pages keep the address's ?variant=…, so that a Fiche projet
// opens in the same version as the page it was opened from (version 1 stays version 1).
export function useVariantLink() {
  const { search } = useLocation()
  return (pathname: string, hash = '') => ({ pathname, search, hash })
}

// The bar at the top of every prototype page: something on the left (menu or back link),
// « Portfolio » in the middle, language and theme on the right.
export function TopBar({
  language,
  setLanguage,
  dark,
  toggleDark,
  left,
  children,
}: Pick<VariantProps, 'language' | 'setLanguage' | 'dark' | 'toggleDark'> & {
  left?: ReactNode
  children?: ReactNode
}) {
  const to = useVariantLink()
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-[#0b1416]/80">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-6 py-3 lg:w-4/5 lg:max-w-none lg:px-0">
        <div className="justify-self-start">{left}</div>
        <Link
          to={to('/')}
          onClick={() => window.scrollTo(0, 0)}
          className="text-sm font-semibold tracking-[0.3em] text-slate-900 uppercase dark:text-white"
        >
          Portfolio
        </Link>
        <div className="flex items-center gap-2 justify-self-end">
          <LanguageToggle language={language} setLanguage={setLanguage} />
          <ThemeToggle dark={dark} toggleDark={toggleDark} label={text[language].theme} />
        </div>
      </div>
      {children}
    </header>
  )
}

export function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <div className={`flex gap-3 text-sm font-semibold ${className}`}>
      <a
        href={links.linkedin}
        className="text-sky-600 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
      >
        LinkedIn
      </a>
      <a
        href={links.github}
        className="text-sky-600 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
      >
        GitHub
      </a>
    </div>
  )
}

export function CvButton({ language, className = '' }: { language: Language; className?: string }) {
  return (
    <a
      href="#"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-teal-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-teal-600/20 transition hover:-translate-y-0.5 hover:bg-teal-700 dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300 ${className}`}
    >
      {text[language].cv}
    </a>
  )
}

const dateLocales: Record<Language, string> = { en: 'en-GB', fr: 'fr-FR' }

export function formatPeriod(experience: Experience, language: Language) {
  if (!experience.dates) return experience.period ?? ''
  const format = (date: string) => {
    const [year, month] = date.split('-').map(Number)
    return new Intl.DateTimeFormat(dateLocales[language], {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(year, month - 1, 1)))
  }
  return `${format(experience.dates.start)} – ${format(experience.dates.end)}`
}

export function newestFirst(experiences: Experience[]) {
  return [...experiences].sort((a, b) => {
    if (!a.dates || !b.dates) return a.dates ? -1 : b.dates ? 1 : 0
    return b.dates.start.localeCompare(a.dates.start)
  })
}

export function skillNames(content: Content) {
  return new Map(
    content.skills.flatMap((group) => group.skills.map((skill) => [skill.id, skill.name])),
  )
}

// A project's picture, or a coloured tile with its initials when it has none yet.
export function ProjectThumb({
  project,
  className = '',
}: {
  project: Project
  className?: string
}) {
  const image = project.images[0]
  return (
    <div
      className={`overflow-hidden bg-gradient-to-br from-teal-500 to-cyan-800 dark:from-teal-700 dark:to-slate-900 ${className}`}
    >
      {image ? (
        <img
          src={image.src}
          alt={image.alt}
          className="size-full bg-white object-contain p-3 transition duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="grid size-full place-items-center text-4xl font-black tracking-tight text-white/90 transition duration-500 group-hover:scale-110">
          {project.title}
        </div>
      )}
    </div>
  )
}

export function ProjectCard({
  project,
  content,
  highlighted,
}: {
  project: Project
  content: Content
  highlighted?: boolean
}) {
  const names = skillNames(content)
  const to = useVariantLink()
  return (
    <Link
      to={to(`/projects/${project.id}`)}
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:bg-slate-900 ${
        highlighted
          ? 'border-teal-500 ring-2 ring-teal-500/40'
          : 'border-slate-200 dark:border-white/10'
      }`}
    >
      <ProjectThumb project={project} className="aspect-[16/9]" />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <span className="text-xs font-semibold tracking-wider text-teal-600 uppercase dark:text-teal-300">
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

// The skill chips. Hovering (or focusing) one shows, beside them, what proves it.
// Layout 1: chips on the left, a wider proof panel centred in the right part.
// Layout 2: each skill group in a card (2 by 2), the proof panel beside them.
// Layout 3: one row per group (name, then chips) over the full width, the proofs below.
export function SkillExplorer({
  content,
  language,
  active,
  setActive,
  layout = 1,
}: {
  content: Content
  language: Language
  active: string | null
  setActive: (skill: string | null) => void
  layout?: 1 | 2 | 3
}) {
  const proofs = active ? proofsOf(active, content) : null
  const names = skillNames(content)
  const to = useVariantLink()
  const count = (skill: string) => {
    const found = proofsOf(skill, content)
    return found.projects.length + found.experiences.length + found.guidedLabs.length
  }
  return (
    <div
      className={
        {
          1: 'grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-12',
          2: 'grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]',
          3: 'flex flex-col gap-8',
        }[layout]
      }
    >
      <div
        className={
          {
            1: 'flex flex-col gap-6',
            2: 'grid gap-4 md:grid-cols-2',
            3: 'flex flex-col divide-y divide-slate-200 dark:divide-white/10',
          }[layout]
        }
      >
        {content.skills.map((group) => (
          <div
            key={group.id}
            className={
              {
                1: '',
                2: 'rounded-2xl border border-slate-200 p-5 dark:border-white/10',
                3: 'grid gap-3 py-5 first:pt-0 md:grid-cols-[14rem_1fr] md:items-baseline',
              }[layout]
            }
          >
            <h3 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">{group.name}</h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => {
                const proven = count(skill.id) > 0
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onMouseEnter={() => setActive(skill.id)}
                    onFocus={() => setActive(skill.id)}
                    className={`rounded-full border px-3.5 py-1.5 text-base transition duration-200 ${
                      active === skill.id
                        ? 'scale-105 border-teal-500 bg-teal-500 text-white dark:text-slate-950'
                        : proven
                          ? 'border-teal-600/30 text-slate-800 hover:border-teal-500 dark:border-teal-400/30 dark:text-slate-200'
                          : 'border-dashed border-slate-300 text-slate-500 dark:border-white/15 dark:text-slate-500'
                    }`}
                  >
                    {skill.name}
                    {proven && <span className="ml-1.5 text-xs opacity-60">{count(skill.id)}</span>}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
      <div
        className={`rounded-2xl border border-slate-200 p-6 dark:border-white/10 ${
          {
            1: 'w-full lg:sticky lg:top-24 lg:max-w-lg lg:self-start lg:justify-self-center',
            2: 'lg:sticky lg:top-24 lg:self-start',
            3: 'min-h-32 bg-slate-50 dark:bg-white/[0.03]',
          }[layout]
        }`}
      >
        {!proofs || !active ? (
          <p className="text-base text-slate-500 dark:text-slate-400">
            {text[language].hoverSkill}
          </p>
        ) : (
          <>
            <p className="mb-3 text-base text-slate-500 dark:text-slate-400">
              {text[language].provenBy}{' '}
              <strong className="text-teal-600 dark:text-teal-300">{names.get(active)}</strong>
            </p>
            {proofs.projects.length + proofs.experiences.length + proofs.guidedLabs.length === 0 ? (
              <p className="text-base text-slate-500">{text[language].noProof}</p>
            ) : (
              <ul className="flex flex-col gap-2 text-base">
                {proofs.projects.map((project) => (
                  <li key={project.id}>
                    <Link
                      to={to(`/projects/${project.id}`)}
                      className="font-semibold text-sky-600 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
                    >
                      {project.title}
                    </Link>
                  </li>
                ))}
                {proofs.experiences.map((experience) => (
                  <li key={experience.id} className="text-slate-700 dark:text-slate-300">
                    {experience.role} · {experience.company}
                  </li>
                ))}
                {proofs.guidedLabs.map((lab) => (
                  <li key={lab.id}>
                    <a
                      href={lab.repositoryUrl}
                      className="text-sky-600 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300"
                    >
                      {lab.name} ({content.ui.skills.guidedLab})
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export function SectionTitle({ index, children }: { index?: string; children: ReactNode }) {
  return (
    <h2 className="mb-8 flex items-baseline gap-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
      {index && <span className="font-mono text-sm text-teal-600 dark:text-teal-300">{index}</span>}
      {children}
    </h2>
  )
}
