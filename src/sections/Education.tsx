import type { Degree, Education as EducationContent, UiLabels } from '../content'

type EducationProps = {
  education: EducationContent
  labels: UiLabels['education']
}

// The degrees, in the order of the content (newest first), then the spoken languages.
export function Education({ education, labels }: EducationProps) {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mx-auto max-w-5xl px-6 py-16"
    >
      <h2 id="education-heading" className="mb-8 text-3xl font-bold text-teal-900">
        {labels.heading}
      </h2>
      <ol className="flex flex-col gap-6">
        {education.degrees.map((degree) => (
          <li key={degree.id}>
            <DegreeCard degree={degree} />
          </li>
        ))}
      </ol>

      <h3 id="languages-heading" className="mt-10 mb-4 text-xl font-bold text-teal-900">
        {labels.languages}
      </h3>
      <ul aria-labelledby="languages-heading" className="flex flex-wrap gap-3">
        {education.languages.map((language) => (
          <li key={language.id} className="rounded-full bg-teal-50 px-4 py-2 text-teal-900">
            <span className="font-semibold">{language.name}</span>
            {' · '}
            {language.level}
          </li>
        ))}
      </ul>
    </section>
  )
}

function DegreeCard({ degree }: { degree: Degree }) {
  const headingId = `degree-${degree.id}`
  const where = [degree.school, degree.place].filter(Boolean).join(' · ')

  return (
    <article
      aria-labelledby={headingId}
      className="flex flex-col gap-2 rounded-2xl border border-teal-100 p-6"
    >
      <h3 id={headingId} className="text-xl font-bold text-teal-900">
        {degree.title}
      </h3>
      <p className="font-semibold text-teal-700">{where}</p>
      <p className="text-sm text-slate-600">{degree.period}</p>
      {degree.highlights.length > 0 && (
        <ul className="flex list-disc flex-col gap-1 pl-5 text-slate-700">
          {degree.highlights.map((highlight, index) => (
            <li key={index}>{highlight}</li>
          ))}
        </ul>
      )}
    </article>
  )
}
