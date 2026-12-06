/* eslint-disable react-refresh/only-export-components -- PROTOTYPE jetable */
// PROTOTYPE jetable — Variante B : barre de menu en haut, grand accueil scindé,
// projets en rangées alternées (image / texte), frise centrée.
import { useState } from 'react'
import { Link } from 'react-router'
import {
  AnimatedName,
  CvButton,
  figures,
  formatPeriod,
  LanguageToggle,
  newestFirst,
  ProjectThumb,
  Reveal,
  sections,
  SkillExplorer,
  skillNames,
  SocialLinks,
  text,
  ThemeToggle,
  type VariantProps,
} from './shared'

export const name = 'Barre en haut + accueil scindé'

export function VariantB({ content, language, setLanguage, dark, toggleDark }: VariantProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [skill, setSkill] = useState<string | null>(null)
  const { profile } = content
  const names = skillNames(content)

  return (
    <div className="min-h-screen bg-white text-slate-700 dark:bg-[#0b1416] dark:text-slate-300">
      <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-[#0b1416]/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <a href="#top" className="font-black tracking-tight text-slate-900 dark:text-white">
            MM<span className="text-teal-500">.</span>
          </a>
          <nav className="hidden gap-6 text-sm font-medium md:flex">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="relative py-1 hover:text-slate-900 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-teal-500 after:transition hover:after:scale-x-100 dark:hover:text-white"
              >
                {section[language]}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LanguageToggle language={language} setLanguage={setLanguage} />
            <ThemeToggle dark={dark} toggleDark={toggleDark} label={text[language].theme} />
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              className="rounded-full border border-slate-300 px-3 py-1 text-sm md:hidden dark:border-white/20"
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="flex flex-col border-t border-slate-200 px-6 py-3 md:hidden dark:border-white/10">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={() => setMenuOpen(false)}
                className="py-2 font-medium"
              >
                {section[language]}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Hero: big name on the left, large photo on the right. */}
      <section id="top" className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 -right-40 size-[36rem] rounded-full bg-teal-400/20 blur-3xl dark:bg-teal-500/10" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
          <div className="flex flex-col gap-6">
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-700 dark:bg-teal-400/10 dark:text-teal-300">
              <span className="size-2 animate-pulse rounded-full bg-teal-500" />
              {text[language].lookingShort}
            </span>
            <h1 className="text-6xl leading-[0.9] font-black tracking-tighter text-slate-900 sm:text-7xl lg:text-8xl dark:text-white">
              <AnimatedName name={profile.name} />
            </h1>
            <p className="text-2xl font-semibold text-teal-600 dark:text-teal-300">
              {profile.title}
            </p>
            <p className="max-w-lg text-lg">{content.about[0]}</p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="rounded-full border-2 border-slate-900 px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-900 hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-slate-900"
              >
                {text[language].seeProjects} →
              </a>
              <CvButton language={language} />
              <SocialLinks />
            </div>
          </div>
          <img
            src={profile.photo.src}
            alt={profile.photo.alt}
            width={512}
            height={512}
            className="mx-auto aspect-[4/5] w-full max-w-sm rotate-2 rounded-[2rem] object-cover shadow-2xl transition duration-500 hover:rotate-0"
          />
        </div>

        {/* Key figures band. */}
        <div className="border-y border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.03]">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-8 sm:grid-cols-3 lg:grid-cols-5">
            {figures[language].map((figure) => (
              <div key={figure.label}>
                <dt className="text-3xl font-black text-slate-900 dark:text-white">
                  {figure.value}
                </dt>
                <dd className="mt-1 text-sm text-slate-500">{figure.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="mx-auto flex max-w-6xl flex-col gap-28 px-6 py-24">
        <section id="about" className="scroll-mt-24">
          <Reveal className="grid gap-6 md:grid-cols-[1fr_2fr]">
            <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">
              {sections[0][language]}
            </h2>
            <div className="flex flex-col gap-4 text-lg">
              {content.about.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="experience" className="scroll-mt-24">
          <Reveal>
            <h2 className="mb-12 text-center text-4xl font-black tracking-tight text-slate-900 dark:text-white">
              {sections[1][language]}
            </h2>
            <ol className="relative flex flex-col gap-12 before:absolute before:inset-y-0 before:left-4 before:w-0.5 before:bg-gradient-to-b before:from-teal-500 before:to-transparent md:before:left-1/2">
              {newestFirst(content.experiences).map((experience, index) => (
                <li
                  key={experience.id}
                  className={`relative pl-12 md:w-1/2 md:pl-0 ${
                    index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:ml-auto md:pl-12'
                  }`}
                >
                  <span
                    className={`absolute top-1 left-2.5 size-4 rounded-full bg-teal-500 ring-4 ring-white dark:ring-[#0b1416] ${
                      index % 2 === 0 ? 'md:right-[-0.5rem] md:left-auto' : 'md:left-[-0.5rem]'
                    }`}
                  />
                  <p className="text-sm font-semibold text-teal-600 dark:text-teal-300">
                    {formatPeriod(experience, language)}
                  </p>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {experience.role}
                  </h3>
                  {experience.company && (
                    <p className="text-sm text-slate-500">{experience.company}</p>
                  )}
                  {experience.highlights[0] && (
                    <p className="mt-2 text-sm">{experience.highlights[0]}</p>
                  )}
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        <section id="projects" className="scroll-mt-24">
          <h2 className="mb-12 text-4xl font-black tracking-tight text-slate-900 dark:text-white">
            {sections[2][language]}
          </h2>
          <div className="flex flex-col gap-16">
            {content.projects.map((project, index) => (
              <Reveal key={project.id}>
                <Link
                  to={`/projects/${project.id}`}
                  className={`group grid items-center gap-8 md:grid-cols-2 ${
                    skill && project.skills.includes(skill as never)
                      ? 'rounded-3xl ring-2 ring-teal-500/50 ring-offset-8 ring-offset-white dark:ring-offset-[#0b1416]'
                      : ''
                  }`}
                >
                  <ProjectThumb
                    project={project}
                    className={`aspect-[4/3] rounded-3xl shadow-xl transition duration-500 group-hover:shadow-2xl ${index % 2 ? 'md:order-2' : ''}`}
                  />
                  <div className="flex flex-col gap-3">
                    <span className="font-mono text-sm text-teal-600 dark:text-teal-300">
                      0{index + 1} · {content.ui.projects.kinds[project.kind]}
                    </span>
                    <h3 className="text-3xl font-black tracking-tight text-slate-900 transition group-hover:text-teal-600 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="text-lg">{project.summary}</p>
                    <p className="text-sm text-slate-500">
                      {project.skills.map((id) => names.get(id)).join(' · ')}
                    </p>
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {content.ui.experiences.projectLink}{' '}
                      <span className="inline-block transition group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="skills" className="scroll-mt-24">
          <Reveal>
            <h2 className="mb-8 text-4xl font-black tracking-tight text-slate-900 dark:text-white">
              {sections[3][language]}
            </h2>
            <SkillExplorer
              content={content}
              language={language}
              active={skill}
              setActive={setSkill}
            />
          </Reveal>
        </section>

        <section id="education" className="grid scroll-mt-24 gap-12 md:grid-cols-2">
          <Reveal>
            <h2 className="mb-6 text-4xl font-black tracking-tight text-slate-900 dark:text-white">
              {sections[4][language]}
            </h2>
            {content.education.degrees.map((degree) => (
              <div key={degree.id} className="mb-6">
                <h3 className="font-bold text-slate-900 dark:text-white">{degree.title}</h3>
                <p className="text-sm text-slate-500">
                  {degree.school} · {degree.period}
                </p>
                <p className="mt-1 text-sm">{degree.highlights.join(' · ')}</p>
              </div>
            ))}
            <div className="flex flex-wrap gap-2">
              {content.education.languages.map((spoken) => (
                <span
                  key={spoken.id}
                  className="rounded-full bg-slate-100 px-3 py-1 text-sm dark:bg-white/5"
                >
                  <strong className="text-slate-900 dark:text-white">{spoken.name}</strong>{' '}
                  {spoken.level}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <h2
              id="engagements"
              className="mb-6 scroll-mt-24 text-4xl font-black tracking-tight text-slate-900 dark:text-white"
            >
              {sections[5][language]}
            </h2>
            {content.engagements.map((engagement) => (
              <div key={engagement.id} className="mb-6">
                <h3 className="font-bold text-slate-900 dark:text-white">{engagement.role}</h3>
                <p className="text-sm text-slate-500">
                  {engagement.organisation} · {engagement.period}
                </p>
                <p className="mt-1 text-sm">{engagement.description}</p>
              </div>
            ))}
            <div className="flex flex-wrap gap-2">
              {content.interests.map((interest) => (
                <span
                  key={interest.id}
                  title={interest.detail}
                  className="rounded-full border border-slate-300 px-3 py-1 text-sm dark:border-white/15"
                >
                  {interest.name}
                </span>
              ))}
            </div>
          </Reveal>
        </section>
      </div>
    </div>
  )
}
