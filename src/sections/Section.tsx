import { useId, type ReactNode } from 'react'
import { Reveal } from './Motion'

type SectionProps = {
  // The anchor of the section (#about), used by the list of sections.
  id: string
  // Its number in the page: "01", "02"…
  index: string
  heading: string
  children: ReactNode
}

// A section of the home page: its numbered title, then its content, which rises and
// fades in when it scrolls into view (a fade only for a Visiteur who asked for less
// motion). aria-labelledby names the section after its title, so screen readers can
// jump from section to section.
export function Section({ id, index, heading, children }: SectionProps) {
  const headingId = useId()
  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-20">
      <Reveal>
        <h2 className="mb-8 flex items-baseline gap-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          <span aria-hidden="true" className="font-mono text-sm text-brand-600 dark:text-brand-300">
            {index}
          </span>
          <span id={headingId}>{heading}</span>
        </h2>
        {children}
      </Reveal>
    </section>
  )
}
