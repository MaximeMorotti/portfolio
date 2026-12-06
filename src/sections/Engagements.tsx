import type { Engagement, Interest, UiLabels } from '../content'

type EngagementsProps = {
  engagements: Engagement[]
  interests: Interest[]
  labels: UiLabels['engagements']
}

// The Engagements (volunteering) and the interests, in two separate lists:
// an Engagement is a commitment, an interest is a hobby.
export function Engagements({ engagements, interests, labels }: EngagementsProps) {
  return (
    <section
      id="engagements"
      aria-labelledby="engagements-heading"
      className="mx-auto max-w-5xl px-6 py-16"
    >
      <h2 id="engagements-heading" className="mb-8 text-3xl font-bold text-teal-900">
        {labels.heading}
      </h2>

      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h3 id="volunteering-heading" className="mb-4 text-xl font-bold text-teal-900">
            {labels.engagements}
          </h3>
          <ul aria-labelledby="volunteering-heading" className="flex flex-col gap-4">
            {engagements.map((engagement) => (
              <li key={engagement.id} className="rounded-2xl border border-teal-100 p-5">
                <p className="font-bold text-teal-900">{engagement.role}</p>
                <p className="font-semibold text-teal-700">
                  {[engagement.organisation, engagement.place].filter(Boolean).join(' · ')}
                </p>
                <p className="text-sm text-slate-600">{engagement.period}</p>
                <p className="mt-2 text-slate-700">{engagement.description}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 id="interests-heading" className="mb-4 text-xl font-bold text-teal-900">
            {labels.interests}
          </h3>
          <ul aria-labelledby="interests-heading" className="flex flex-col gap-3">
            {interests.map((interest) => (
              <li key={interest.id} className="text-slate-700">
                <span className="font-semibold text-teal-900">{interest.name}</span>
                {interest.detail && <> · {interest.detail}</>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
