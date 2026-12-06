import type { UiLabels } from '../content'

type AboutProps = {
  paragraphs: string[]
  labels: UiLabels['about']
}

// A short text in Maxime's own voice.
export function About({ paragraphs, labels }: AboutProps) {
  return (
    <section id="about" aria-labelledby="about-heading" className="mx-auto max-w-3xl px-6 py-16">
      <h2 id="about-heading" className="mb-6 text-3xl font-bold text-teal-900">
        {labels.heading}
      </h2>
      <div className="flex flex-col gap-4 text-lg text-slate-700">
        {/* The index as key: the paragraphs never change order. */}
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </section>
  )
}
