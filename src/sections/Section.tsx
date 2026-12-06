import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

type SectionProps = {
  // The anchor of the section (#about), used by the list of sections.
  id: string
  // Its number in the page: "01", "02"…
  index: string
  heading: string
  children: ReactNode
}

// A section of the home page: its numbered title, then its content, which fades in
// when it scrolls into view. aria-labelledby names the section after its title, so
// screen readers can jump from section to section.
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

// Fades a block in when it scrolls into view (just a fade for a Visiteur who asked
// for less motion). IntersectionObserver tells when an element enters the screen; a
// browser without it shows the block at once.
function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(() => !('IntersectionObserver' in window))
  useEffect(() => {
    const node = ref.current
    if (!node || shown) return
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
  }, [shown])
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:translate-y-0 ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      {children}
    </div>
  )
}
