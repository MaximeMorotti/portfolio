/* eslint-disable react-refresh/only-export-components -- PROTOTYPE jetable */
// PROTOTYPE jetable — Variante A : colonne fixe à gauche, contenu qui défile à droite.
import { useEffect, useState } from 'react'
import {
  AnimatedName,
  CvButton,
  figures,
  formatPeriod,
  LanguageToggle,
  newestFirst,
  ProjectCard,
  Reveal,
  SectionTitle,
  sections,
  SkillExplorer,
  SocialLinks,
  text,
  ThemeToggle,
  type VariantProps,
} from './shared'

export const name = 'Colonne fixe à gauche'

// Which section is on screen, to light up its menu entry.
function useActiveSection() {
  const [active, setActive] = useState<string>('about')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    for (const section of sections) {
      const node = document.getElementById(section.id)
      if (node) observer.observe(node)
    }
    return () => observer.disconnect()
  }, [])
  return active
}

export function VariantA({ content, language, setLanguage, dark, toggleDark }: VariantProps) {
  const active = useActiveSection()
  const [menuOpen, setMenuOpen] = useState(false)
  const [skill, setSkill] = useState<string | null>(null)
  const { profile } = content

  const nav = (
    <nav className="flex flex-col gap-1">
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          onClick={() => setMenuOpen(false)}
          className={`group flex items-center gap-3 py-1.5 text-sm font-semibold tracking-wide uppercase transition ${
            active === section.id
              ? 'text-teal-600 dark:text-teal-300'
              : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
          }`}
        >
          <span
            className={`h-px transition-all duration-300 ${
              active === section.id ? 'w-12 bg-teal-500' : 'w-6 bg-slate-400 group-hover:w-10'
            }`}
          />
          {section[language]}
        </a>
      ))}
    </nav>
  )

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-300">
      {/* Mobile: a bar at the top with a menu button. */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-slate-50/90 px-5 py-3 backdrop-blur lg:hidden dark:border-white/10 dark:bg-slate-950/90">
        <span className="font-bold text-slate-900 dark:text-white">{profile.name}</span>
        <div className="flex items-center gap-2">
          <ThemeToggle dark={dark} toggleDark={toggleDark} label={text[language].theme} />
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            className="rounded-full border border-slate-300 px-3 py-1 text-sm dark:border-white/20"
          >
            {menuOpen ? '✕' : '☰'} {text[language].menu}
          </button>
        </div>
      </header>
      {menuOpen && (
        <div className="sticky top-14 z-10 flex flex-col gap-4 border-b border-slate-200 bg-slate-50 p-5 lg:hidden dark:border-white/10 dark:bg-slate-950">
          {nav}
          <LanguageToggle language={language} setLanguage={setLanguage} />
        </div>
      )}

      <div className="mx-auto max-w-7xl lg:grid lg:grid-cols-[22rem_1fr] lg:gap-12 lg:px-10">
        {/* Desktop: the identity column stays in place while the content scrolls. */}
        <aside className="px-6 pt-10 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:px-0 lg:py-14">
          <div className="flex flex-col gap-5">
            <img
              src={profile.photo.src}
              alt={profile.photo.alt}
              width={512}
              height={512}
              className="size-24 rounded-2xl object-cover shadow-xl ring-1 ring-black/5 lg:size-28"
            />
            <h1 className="text-5xl leading-[0.95] font-black tracking-tight text-slate-900 dark:text-white">
              <AnimatedName name={profile.name} />
            </h1>
            <p className="text-lg font-semibold text-teal-600 dark:text-teal-300">
              {profile.title}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">{profile.lookingFor}</p>
            <div className="hidden pt-6 lg:block">{nav}</div>
          </div>
          <div className="mt-6 flex flex-col gap-4 lg:mt-0">
            <CvButton language={language} className="self-start" />
            <SocialLinks className="text-slate-600 dark:text-slate-400" />
            <div className="hidden items-center gap-2 lg:flex">
              <LanguageToggle language={language} setLanguage={setLanguage} />
              <ThemeToggle dark={dark} toggleDark={toggleDark} label={text[language].theme} />
            </div>
          </div>
        </aside>

        <main className="flex flex-col gap-24 px-6 py-14 lg:px-0">
          <section id="about" className="scroll-mt-20">
            <Reveal>
              <SectionTitle index="01">{sections[0][language]}</SectionTitle>
              <div className="flex max-w-2xl flex-col gap-4 text-lg leading-relaxed">
                {content.about.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
              <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-3 xl:grid-cols-5 dark:border-white/10 dark:bg-white/10">
                {figures[language].map((figure) => (
                  <div key={figure.label} className="bg-white p-4 dark:bg-slate-900">
                    <dt className="text-2xl font-black text-teal-600 dark:text-teal-300">
                      {figure.value}
                    </dt>
                    <dd className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {figure.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </section>

          <section id="experience" className="scroll-mt-20">
            <Reveal>
              <SectionTitle index="02">{sections[1][language]}</SectionTitle>
              <ol className="relative flex flex-col gap-10 border-l-2 border-teal-500/30 pl-8">
                {newestFirst(content.experiences).map((experience) => (
                  <li key={experience.id} className="relative">
                    <span className="absolute top-1.5 -left-[41px] size-4 rounded-full border-4 border-slate-50 bg-teal-500 dark:border-slate-950" />
                    <p className="font-mono text-xs text-teal-600 dark:text-teal-300">
                      {formatPeriod(experience, language)}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
                      {experience.role}
                    </h3>
                    {experience.company && (
                      <p className="text-sm font-semibold text-slate-500">
                        {[experience.company, experience.place].filter(Boolean).join(' · ')}
                      </p>
                    )}
                    {experience.highlights.length > 0 && (
                      <ul className="mt-3 flex max-w-2xl list-disc flex-col gap-1 pl-5 text-sm">
                        {experience.highlights.map((highlight, index) => (
                          <li key={index}>{highlight}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ol>
            </Reveal>
          </section>

          <section id="projects" className="scroll-mt-20">
            <Reveal>
              <SectionTitle index="03">{sections[2][language]}</SectionTitle>
              <div className="grid gap-6 md:grid-cols-2">
                {content.projects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    content={content}
                    highlighted={skill !== null && project.skills.includes(skill as never)}
                  />
                ))}
              </div>
            </Reveal>
          </section>

          <section id="skills" className="scroll-mt-20">
            <Reveal>
              <SectionTitle index="04">{sections[3][language]}</SectionTitle>
              <SkillExplorer
                content={content}
                language={language}
                active={skill}
                setActive={setSkill}
              />
            </Reveal>
          </section>

          <section id="education" className="scroll-mt-20">
            <Reveal>
              <SectionTitle index="05">{sections[4][language]}</SectionTitle>
              <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
                <div className="flex flex-col gap-6">
                  {content.education.degrees.map((degree) => (
                    <div key={degree.id}>
                      <p className="font-mono text-xs text-teal-600 dark:text-teal-300">
                        {degree.period}
                      </p>
                      <h3 className="mt-1 font-bold text-slate-900 dark:text-white">
                        {degree.title}
                      </h3>
                      <p className="text-sm text-slate-500">{degree.school}</p>
                      <ul className="mt-2 list-disc pl-5 text-sm">
                        {degree.highlights.map((highlight, index) => (
                          <li key={index}>{highlight}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div>
                  <h3 className="mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                    {content.ui.education.languages}
                  </h3>
                  <ul className="flex flex-col gap-3">
                    {content.education.languages.map((spoken) => (
                      <li
                        key={spoken.id}
                        className="flex justify-between border-b border-slate-200 pb-2 dark:border-white/10"
                      >
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {spoken.name}
                        </span>
                        <span className="text-sm text-slate-500">{spoken.level}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </section>

          <section id="engagements" className="scroll-mt-20">
            <Reveal>
              <SectionTitle index="06">{content.ui.engagements.heading}</SectionTitle>
              <div className="grid gap-8 md:grid-cols-2">
                <div className="flex flex-col gap-4">
                  {content.engagements.map((engagement) => (
                    <div
                      key={engagement.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg dark:border-white/10 dark:bg-slate-900"
                    >
                      <p className="font-mono text-xs text-teal-600 dark:text-teal-300">
                        {engagement.period}
                      </p>
                      <h3 className="mt-1 font-bold text-slate-900 dark:text-white">
                        {engagement.role}
                      </h3>
                      <p className="text-sm text-slate-500">{engagement.organisation}</p>
                      <p className="mt-2 text-sm">{engagement.description}</p>
                    </div>
                  ))}
                </div>
                <ul className="flex flex-col gap-3">
                  {content.interests.map((interest) => (
                    <li
                      key={interest.id}
                      className="border-b border-slate-200 pb-3 dark:border-white/10"
                    >
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {interest.name}
                      </span>
                      {interest.detail && (
                        <span className="block text-sm text-slate-500">{interest.detail}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </section>
        </main>
      </div>
    </div>
  )
}
