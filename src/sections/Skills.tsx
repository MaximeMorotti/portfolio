import { useId } from 'react'
import { proofCount, proofsOf, type Content } from '../content'
import { ProofList } from './ProofList'
import { Section } from './Section'

type SkillsProps = {
  content: Content
  // The Compétence whose proofs are shown, or none. The home page keeps it, so that
  // the project cards that prove it can stand out too.
  active: string | null
  setActive: (skill: string | null) => void
}

// One row per group of Compétences, over the full width; pointing at one (mouse,
// keyboard focus or tap) shows what proves it in the band below. No level, no gauge.
export function Skills({ content, active, setActive }: SkillsProps) {
  const labels = content.ui.skills
  const bandId = useId()
  const skills = content.skills.flatMap((group) => group.skills)
  const activeSkill = skills.find((skill) => skill.id === active)
  const proofs = activeSkill ? proofsOf(activeSkill.id, content) : null

  return (
    <Section id="skills" index="04" heading={labels.heading}>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col divide-y divide-slate-200 dark:divide-white/10">
          {content.skills.map((group) => (
            <div
              key={group.id}
              className="grid gap-3 py-5 first:pt-0 md:grid-cols-[14rem_1fr] md:items-baseline"
            >
              <h3 className="mb-3 text-lg font-bold text-slate-900 dark:text-white">
                {group.name}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const count = proofCount(proofsOf(skill.id, content))
                  // With no proof, plain text: nothing is claimed that cannot be checked.
                  if (count === 0)
                    return (
                      <li
                        key={skill.id}
                        title={labels.noProof}
                        className="rounded-full border border-dashed border-slate-300 px-3.5 py-1.5 text-base text-slate-500 dark:text-slate-400 dark:border-white/15"
                      >
                        {skill.name}
                      </li>
                    )
                  const isActive = skill.id === active
                  return (
                    <li key={skill.id}>
                      {/* aria-expanded and aria-controls tell screen readers that the
                          button opens the band of proofs. */}
                      <button
                        type="button"
                        aria-expanded={isActive}
                        aria-controls={bandId}
                        onMouseEnter={() => setActive(skill.id)}
                        onFocus={() => setActive(skill.id)}
                        onClick={() => setActive(skill.id)}
                        className={`rounded-full border px-3.5 py-1.5 text-base transition duration-200 ${
                          isActive
                            ? 'scale-105 border-brand-600 bg-brand-600 text-white motion-reduce:scale-100 dark:border-brand-500 dark:bg-brand-500 dark:text-slate-950'
                            : 'border-brand-600/30 text-slate-800 hover:border-brand-500 dark:border-brand-400/30 dark:text-slate-200'
                        }`}
                      >
                        {skill.name}
                        {/* The number of proofs, for the eye; the band gives them to screen readers. */}
                        <span aria-hidden="true" className="ml-1.5 text-xs opacity-60">
                          {count}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
        <div
          id={bandId}
          className="min-h-32 rounded-2xl border border-slate-200 bg-slate-50 p-6 dark:border-white/10 dark:bg-white/[0.03]"
        >
          {activeSkill && proofs ? (
            <>
              <p className="mb-3 text-base text-slate-500 dark:text-slate-400">
                {labels.provenBy}{' '}
                <strong className="text-brand-600 dark:text-brand-300">{activeSkill.name}</strong>
              </p>
              <ProofList proofs={proofs} skillName={activeSkill.name} labels={content.ui} />
            </>
          ) : (
            <p className="text-base text-slate-500 dark:text-slate-400">{labels.intro}</p>
          )}
        </div>
      </div>
    </Section>
  )
}
