import { Link } from 'react-router'
import type { Experience, Language, UiLabels } from '../content'
import { linkClass } from './ContactButtons'
import { Section } from './Section'

type ExperiencesProps = {
  experiences: Experience[]
  labels: UiLabels['experiences']
  language: Language
}

// The Expériences on a timeline, newest first. One with a Fiche projet (NTICO) links to it.
export function Experiences({ experiences, labels, language }: ExperiencesProps) {
  return (
    <Section id="experience" index="02" heading={labels.heading}>
      <ol className="relative flex flex-col gap-10 border-l-2 border-brand-500/30 pl-8">
        {newestFirst(experiences).map((experience) => (
          <li key={experience.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute top-1.5 -left-[41px] size-4 rounded-full border-4 border-white bg-brand-500 dark:border-night"
            />
            <ExperienceEntry experience={experience} labels={labels} language={language} />
          </li>
        ))}
      </ol>
    </Section>
  )
}

function ExperienceEntry({
  experience,
  labels,
  language,
}: {
  experience: Experience
  labels: UiLabels['experiences']
  language: Language
}) {
  const headingId = `experience-${experience.id}`
  const where = [experience.company, experience.place].filter(Boolean).join(' · ')

  return (
    <article aria-labelledby={headingId}>
      <p className="font-mono text-xs text-brand-600 dark:text-brand-300">
        {experience.dates ? (
          <>
            <DateText date={experience.dates.start} language={language} />
            {' – '}
            <DateText date={experience.dates.end} language={language} />
            {' · '}
            {formatDuration(experience.dates, labels)}
          </>
        ) : (
          experience.period
        )}
      </p>
      <h3 id={headingId} className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
        {experience.role}
      </h3>
      {where && <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{where}</p>}
      {experience.companyDescription && (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          {experience.companyDescription}
        </p>
      )}
      {experience.summary && <p className="mt-3 max-w-6xl text-base">{experience.summary}</p>}
      {experience.highlights.length > 0 && (
        <ul className="mt-3 flex max-w-6xl list-disc flex-col gap-1 pl-5 text-base">
          {/* The index as key: the list never changes order, and two highlights may share a text. */}
          {experience.highlights.map((highlight, index) => (
            <li key={index}>{highlight}</li>
          ))}
        </ul>
      )}
      {experience.projectId && (
        <Link
          to={`/projects/${experience.projectId}`}
          className={`mt-3 inline-block text-base font-semibold ${linkClass}`}
        >
          {labels.projectLink}
        </Link>
      )}
    </article>
  )
}

// Undated Expériences go last. ISO dates sort correctly as plain text.
// `[...list]` copies the list first: sort() would otherwise change the content itself.
function newestFirst(experiences: Experience[]) {
  return [...experiences].sort((a, b) => {
    if (!a.dates || !b.dates) return a.dates ? -1 : b.dates ? 1 : 0
    return b.dates.start.localeCompare(a.dates.start)
  })
}

// Intl.DateTimeFormat writes dates the way each language does: "1 August 2025",
// "1 août 2025". British English puts the day first, like French.
const dateLocales: Record<Language, string> = { en: 'en-GB', fr: 'fr-FR' }

function parseDate(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  return { year, month, day }
}

// <time dateTime> gives the machine-readable date alongside the written one.
function DateText({ date, language }: { date: string; language: Language }) {
  const { year, month, day } = parseDate(date)
  const text = new Intl.DateTimeFormat(dateLocales[language], {
    day: day ? 'numeric' : undefined,
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day ?? 1)))
  return <time dateTime={date}>{text}</time>
}

// In whole months, rounded. Both ends count: June to July is 2 months,
// 1 August to 9 January is 5 months and 9 days, so 5 months.
function formatDuration(dates: { start: string; end: string }, labels: UiLabels['experiences']) {
  const start = parseDate(dates.start)
  const end = parseDate(dates.end)
  const months = (end.year - start.year) * 12 + (end.month - start.month)
  const extra = start.day && end.day ? (end.day - start.day + 1) / 30 : 1
  const count = Math.max(1, Math.round(months + extra))
  return `${count} ${count === 1 ? labels.month : labels.months}`
}
