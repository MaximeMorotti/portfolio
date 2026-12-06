import { Link } from 'react-router'
import type { Experience, Language, UiLabels } from '../content'

type ExperiencesProps = {
  experiences: Experience[]
  labels: UiLabels['experiences']
  language: Language
}

// The Expériences, newest first. One with a Fiche projet (NTICO) links to it.
export function Experiences({ experiences, labels, language }: ExperiencesProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-5xl px-6 py-16"
    >
      <h2 id="experience-heading" className="mb-8 text-3xl font-bold text-teal-900">
        {labels.heading}
      </h2>
      <ol className="flex flex-col gap-6">
        {newestFirst(experiences).map((experience) => (
          <li key={experience.id}>
            <ExperienceCard experience={experience} labels={labels} language={language} />
          </li>
        ))}
      </ol>
    </section>
  )
}

function ExperienceCard({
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
    <article
      aria-labelledby={headingId}
      className="flex flex-col gap-3 rounded-2xl border border-teal-100 p-6"
    >
      <header className="flex flex-col gap-1">
        <h3 id={headingId} className="text-xl font-bold text-teal-900">
          {experience.role}
        </h3>
        {where && <p className="font-semibold text-teal-700">{where}</p>}
        {experience.companyDescription && (
          <p className="text-sm text-slate-600">{experience.companyDescription}</p>
        )}
        <p className="text-sm text-slate-600">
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
      </header>

      {experience.summary && <p className="text-slate-700">{experience.summary}</p>}

      {experience.highlights.length > 0 && (
        <ul className="flex list-disc flex-col gap-1 pl-5 text-slate-700">
          {/* The index as key: the list never changes order, and two highlights may share a text. */}
          {experience.highlights.map((highlight, index) => (
            <li key={index}>{highlight}</li>
          ))}
        </ul>
      )}

      {experience.projectId && (
        <Link
          to={`/projects/${experience.projectId}`}
          className="self-start font-semibold text-teal-700 hover:underline"
        >
          {labels.projectLink} <span aria-hidden="true">→</span>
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
