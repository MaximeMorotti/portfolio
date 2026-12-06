import { Section } from './Section'

type AboutProps = {
  paragraphs: string[]
  heading: string
}

// The About text, in Maxime's own voice.
export function About({ paragraphs, heading }: AboutProps) {
  return (
    <Section id="about" index="01" heading={heading}>
      <div className="flex max-w-6xl flex-col gap-4 text-lg leading-relaxed">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </Section>
  )
}
