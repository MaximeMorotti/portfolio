/* eslint-disable react-refresh/only-export-components -- PROTOTYPE jetable */
// PROTOTYPE jetable — Variante C : tableau de bord en tuiles (« bento »).
// Tout le profil tient en peu d'écrans ; chaque tuile est une info.
import { useState, type ReactNode } from 'react'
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
  SocialLinks,
  text,
  ThemeToggle,
  type VariantProps,
} from './shared'

export const name = 'Tableau de bord en tuiles'

function Tile({
  children,
  className = '',
  id,
}: {
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <div
      id={id}
      className={`scroll-mt-20 rounded-3xl border border-slate-200 bg-white p-6 transition duration-300 hover:border-teal-500/50 hover:shadow-lg dark:border-white/10 dark:bg-zinc-900 ${className}`}
    >
      {children}
    </div>
  )
}

function TileLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 font-mono text-xs tracking-wider text-teal-600 uppercase dark:text-teal-300">
      {children}
    </p>
  )
}

export function VariantC({ content, language, setLanguage, dark, toggleDark }: VariantProps) {
  const [skill, setSkill] = useState<string | null>(null)
  const { profile } = content
  const [first, ...otherProjects] = content.projects

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
      <header className="sticky top-0 z-20 bg-zinc-100/80 backdrop-blur dark:bg-zinc-950/80">
        <div className="mx-auto flex max-w-7xl items-center gap-4 overflow-x-auto px-4 py-3">
          <span className="font-bold whitespace-nowrap text-zinc-900 dark:text-white">
            {profile.name}
          </span>
          <nav className="flex gap-1 text-sm">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="rounded-full px-3 py-1 whitespace-nowrap hover:bg-white dark:hover:bg-zinc-800"
              >
                {section[language]}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <LanguageToggle language={language} setLanguage={setLanguage} />
            <ThemeToggle dark={dark} toggleDark={toggleDark} label={text[language].theme} />
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl auto-rows-min grid-cols-1 gap-4 px-4 pt-4 pb-16 md:grid-cols-4">
        {/* Identity: the biggest tile. */}
        <Tile className="relative overflow-hidden md:col-span-2 md:row-span-2">
          <div className="pointer-events-none absolute -right-16 -bottom-16 size-72 rounded-full bg-teal-400/20 blur-3xl" />
          <div className="relative flex h-full flex-col gap-5">
            <div className="flex items-center gap-4">
              <img
                src={profile.photo.src}
                alt={profile.photo.alt}
                width={512}
                height={512}
                className="size-20 rounded-full object-cover ring-4 ring-teal-500/20"
              />
              <span className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700 dark:bg-teal-400/10 dark:text-teal-300">
                <span className="size-2 animate-pulse rounded-full bg-teal-500" />
                {text[language].lookingShort}
              </span>
            </div>
            <h1 className="text-5xl leading-none font-black tracking-tight text-zinc-900 sm:text-6xl dark:text-white">
              <AnimatedName name={profile.name} />
            </h1>
            <p className="text-xl font-semibold text-teal-600 dark:text-teal-300">
              {profile.title}
            </p>
            <p className="text-sm">{profile.lookingFor}</p>
            <div className="mt-auto flex flex-wrap items-center gap-4">
              <CvButton language={language} />
              <SocialLinks />
            </div>
          </div>
        </Tile>

        {/* Key figures: one small tile each. */}
        {figures[language].slice(0, 4).map((figure) => (
          <Tile key={figure.label} className="flex flex-col justify-end">
            <p className="text-4xl font-black text-zinc-900 dark:text-white">{figure.value}</p>
            <p className="mt-1 text-sm text-zinc-500">{figure.label}</p>
          </Tile>
        ))}

        <Tile id="about" className="md:col-span-2">
          <TileLabel>{sections[0][language]}</TileLabel>
          <div className="flex flex-col gap-3">
            {content.about.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </Tile>

        <Tile id="experience" className="md:col-span-2">
          <TileLabel>{sections[1][language]}</TileLabel>
          <ol className="flex flex-col divide-y divide-zinc-200 dark:divide-white/10">
            {newestFirst(content.experiences).map((experience) => (
              <li key={experience.id} className="flex items-baseline justify-between gap-4 py-3">
                <div>
                  <p className="font-semibold text-zinc-900 dark:text-white">{experience.role}</p>
                  <p className="text-sm text-zinc-500">{experience.company}</p>
                </div>
                <p className="shrink-0 font-mono text-xs text-zinc-500">
                  {formatPeriod(experience, language)}
                </p>
              </li>
            ))}
          </ol>
        </Tile>

        {/* Projects: the first one large, the others as smaller tiles. */}
        <div id="projects" className="scroll-mt-20 md:col-span-4">
          <Reveal className="grid gap-4 md:grid-cols-4">
            {first && (
              <Link
                to={`/projects/${first.id}`}
                className={`group relative overflow-hidden rounded-3xl md:col-span-2 md:row-span-2 ${skill && first.skills.includes(skill as never) ? 'ring-4 ring-teal-500' : ''}`}
              >
                <ProjectThumb project={first} className="aspect-square md:aspect-auto md:h-full" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                  <p className="font-mono text-xs uppercase opacity-80">
                    {content.ui.projects.kinds[first.kind]}
                  </p>
                  <h3 className="text-3xl font-black">{first.title}</h3>
                  <p className="mt-1 max-w-md text-sm opacity-90">{first.summary}</p>
                </div>
              </Link>
            )}
            {otherProjects.map((project) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className={`group flex flex-col overflow-hidden rounded-3xl border bg-white transition hover:-translate-y-1 hover:shadow-xl dark:bg-zinc-900 ${
                  skill && project.skills.includes(skill as never)
                    ? 'border-teal-500 ring-2 ring-teal-500/40'
                    : 'border-zinc-200 dark:border-white/10'
                }`}
              >
                <ProjectThumb project={project} className="aspect-video" />
                <div className="p-4">
                  <p className="font-mono text-xs text-teal-600 uppercase dark:text-teal-300">
                    {content.ui.projects.kinds[project.kind]}
                  </p>
                  <h3 className="font-bold text-zinc-900 dark:text-white">{project.title}</h3>
                </div>
              </Link>
            ))}
          </Reveal>
        </div>

        <Tile id="skills" className="md:col-span-4">
          <TileLabel>{sections[3][language]}</TileLabel>
          <SkillExplorer
            content={content}
            language={language}
            active={skill}
            setActive={setSkill}
          />
        </Tile>

        <Tile id="education" className="md:col-span-2">
          <TileLabel>{sections[4][language]}</TileLabel>
          {content.education.degrees.map((degree) => (
            <div key={degree.id} className="mb-4">
              <p className="font-semibold text-zinc-900 dark:text-white">{degree.title}</p>
              <p className="text-sm text-zinc-500">
                {degree.school} · {degree.period}
              </p>
            </div>
          ))}
        </Tile>

        <Tile>
          <TileLabel>{content.ui.education.languages}</TileLabel>
          <ul className="flex flex-col gap-2 text-sm">
            {content.education.languages.map((spoken) => (
              <li key={spoken.id} className="flex justify-between">
                <span className="font-semibold text-zinc-900 dark:text-white">{spoken.name}</span>
                <span>{spoken.level}</span>
              </li>
            ))}
          </ul>
        </Tile>

        <Tile className="flex flex-col justify-end">
          <p className="text-4xl font-black text-zinc-900 dark:text-white">
            {figures[language][4].value}
          </p>
          <p className="mt-1 text-sm text-zinc-500">{figures[language][4].label}</p>
        </Tile>

        <Tile id="engagements" className="md:col-span-2">
          <TileLabel>{content.ui.engagements.engagements}</TileLabel>
          {content.engagements.map((engagement) => (
            <div key={engagement.id} className="mb-4">
              <p className="font-semibold text-zinc-900 dark:text-white">{engagement.role}</p>
              <p className="text-sm text-zinc-500">
                {engagement.organisation} · {engagement.period}
              </p>
            </div>
          ))}
        </Tile>

        <Tile className="md:col-span-2">
          <TileLabel>{content.ui.engagements.interests}</TileLabel>
          <div className="flex flex-wrap gap-2">
            {content.interests.map((interest) => (
              <span
                key={interest.id}
                title={interest.detail}
                className="rounded-full bg-zinc-100 px-3 py-1 text-sm dark:bg-zinc-800"
              >
                {interest.name}
              </span>
            ))}
          </div>
        </Tile>
      </main>
    </div>
  )
}
