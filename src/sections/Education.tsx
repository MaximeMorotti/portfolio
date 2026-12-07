import type { Education as EducationContent, UiLabels } from '../content'
import { Section } from './Section'

type EducationProps = {
  education: EducationContent
  labels: UiLabels['education']
}

const card = 'rounded-2xl border border-slate-200 p-6 dark:border-white/10'

// Two cards of the same width: the degrees, and the spoken languages.
export function Education({ education, labels }: EducationProps) {
  return (
    <Section id="education" index="03" heading={labels.heading}>
      <div className="grid gap-6 lg:grid-cols-2">
        <div className={`flex flex-col gap-8 ${card}`}>
          {education.degrees.map((degree) => (
            <article key={degree.id} aria-labelledby={`degree-${degree.id}`}>
              <p className="font-mono text-xs text-brand-600 dark:text-brand-300">
                {degree.period}
              </p>
              <h3
                id={`degree-${degree.id}`}
                className="mt-1 text-xl font-bold text-slate-900 dark:text-white"
              >
                {degree.title}
              </h3>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                {[degree.school, degree.place].filter(Boolean).join(' · ')}
              </p>
              {degree.highlights.length > 0 && (
                <ul className="mt-3 list-disc pl-5 text-base">
                  {degree.highlights.map((highlight, index) => (
                    <li key={index}>{highlight}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
        <div className={card}>
          <h3
            id="spoken-languages"
            className="mb-4 text-xl font-bold text-slate-900 dark:text-white"
          >
            {labels.languages}
          </h3>
          <ul aria-labelledby="spoken-languages" className="flex flex-col">
            {education.languages.map((spoken) => (
              <li
                key={spoken.id}
                className="flex items-baseline justify-between gap-4 border-b border-slate-200 py-3 last:border-0 dark:border-white/10"
              >
                <span className="text-lg font-semibold text-slate-900 dark:text-white">
                  {spoken.name}
                </span>
                <span className="text-right text-base text-slate-500 dark:text-slate-400">
                  {spoken.level}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
