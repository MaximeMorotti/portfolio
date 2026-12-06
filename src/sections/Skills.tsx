import { proofsOf, type Content } from '../content'
import { SkillProofs } from './SkillProofs'

type SkillsProps = {
  content: Content
}

// The Compétences by group, as on the CV. No level, no gauge: each Compétence opens
// the Projets vitrine, Expériences and TP guidés that prove it.
export function Skills({ content }: SkillsProps) {
  const labels = content.ui.skills
  return (
    <section id="skills" aria-labelledby="skills-heading" className="mx-auto max-w-5xl px-6 py-16">
      <h2 id="skills-heading" className="mb-2 text-3xl font-bold text-teal-900">
        {labels.heading}
      </h2>
      <p className="mb-8 text-slate-600">{labels.intro}</p>
      <div className="grid gap-8 sm:grid-cols-2">
        {content.skills.map((group) => (
          <div key={group.id}>
            <h3 className="mb-3 text-lg font-bold text-teal-900">{group.name}</h3>
            <ul className="flex flex-col gap-2">
              {group.skills.map((skill) => (
                <li key={skill.id}>
                  <SkillProofs
                    skill={skill}
                    proofs={proofsOf(skill.id, content)}
                    labels={content.ui}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
