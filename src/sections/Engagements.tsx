import type { Engagement, Interest, UiLabels } from '../content'
import { Section } from './Section'

type EngagementsProps = {
  engagements: Engagement[]
  interests: Interest[]
  labels: UiLabels['engagements']
}

// The Engagements (volunteering) in cards, the interests in a list beside them.
// The two lists are named for screen readers, since they have no visible title.
export function Engagements({ engagements, interests, labels }: EngagementsProps) {
  return (
    <Section id="engagements" index="06" heading={labels.heading}>
      <div className="grid gap-10 md:grid-cols-2">
        <ul aria-label={labels.engagements} className="flex flex-col gap-4">
          {engagements.map((engagement) => (
            <li
              key={engagement.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 transition motion-safe:hover:-translate-y-0.5 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03]"
            >
              <p className="font-mono text-xs text-brand-600 dark:text-brand-300">
                {engagement.period}
              </p>
              <h3 className="mt-1 font-bold text-slate-900 dark:text-white">{engagement.role}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {[engagement.organisation, engagement.place].filter(Boolean).join(' · ')}
              </p>
              <p className="mt-2 text-sm">{engagement.description}</p>
            </li>
          ))}
        </ul>
        <ul aria-label={labels.interests} className="flex flex-col gap-3">
          {interests.map((interest) => (
            <li key={interest.id} className="border-b border-slate-200 pb-3 dark:border-white/10">
              <span className="font-semibold text-slate-900 dark:text-white">{interest.name}</span>
              {interest.detail && (
                <span className="block text-sm text-slate-500 dark:text-slate-400">
                  {interest.detail}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
