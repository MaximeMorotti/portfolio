// PROTOTYPE jetable — Accueil « Final » (ex-F) : l'accueil (gros nom, photo, bandeau de
// chiffres), puis le contenu avec la colonne fixe à gauche, dans l'ordre choisi par Maxime :
// À propos, Expériences, Formation, Compétences, Projets, Engagements.
// Retenu par Maxime : la Formation de F2 (cartes) et les Compétences de F3 (pleine largeur).
import { useEffect, useState } from 'react'
import type { Content } from '../content'
import {
  AnimatedName,
  CvButton,
  figures,
  formatPeriod,
  newestFirst,
  ProjectCard,
  Reveal,
  SectionTitle,
  sections,
  SkillExplorer,
  SocialLinks,
  text,
  TopBar,
  type VariantProps,
} from './shared'

// A union type: Layout can only be 1, 2 or 3, and TypeScript refuses any other number.
export type Layout = 1 | 2 | 3

// Layout 1: degrees on the left, the languages table centred in the right part.
// Layout 2: two cards of the same width, degrees and languages.
// Layout 3: the degrees side by side, then one tile per language across the width.
function Education({ content, layout }: { content: Content; layout: Layout }) {
  const degrees = content.education.degrees.map((degree) => (
    <div key={degree.id}>
      <p className="font-mono text-xs text-teal-600 dark:text-teal-300">{degree.period}</p>
      <h3 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">{degree.title}</h3>
      <p className="text-sm font-semibold text-slate-500">
        {[degree.school, degree.place].filter(Boolean).join(' · ')}
      </p>
      <ul className="mt-3 list-disc pl-5 text-base">
        {degree.highlights.map((highlight, index) => (
          <li key={index}>{highlight}</li>
        ))}
      </ul>
    </div>
  ))
  const languagesTitle = (
    <h3 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
      {content.ui.education.languages}
    </h3>
  )
  const languageRows = (
    <ul className="flex flex-col">
      {content.education.languages.map((spoken) => (
        <li
          key={spoken.id}
          className="flex items-baseline justify-between gap-4 border-b border-slate-200 py-3 last:border-0 dark:border-white/10"
        >
          <span className="text-lg font-semibold text-slate-900 dark:text-white">
            {spoken.name}
          </span>
          <span className="text-right text-base text-slate-500">{spoken.level}</span>
        </li>
      ))}
    </ul>
  )
  const card = 'rounded-2xl border border-slate-200 p-6 dark:border-white/10'

  if (layout === 1)
    return (
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-12">
        <div className="flex flex-col gap-8">{degrees}</div>
        <div className={`w-full lg:max-w-lg lg:justify-self-center ${card}`}>
          {languagesTitle}
          {languageRows}
        </div>
      </div>
    )
  if (layout === 2)
    return (
      <div className="grid gap-6 lg:grid-cols-2">
        <div className={`flex flex-col gap-8 ${card}`}>{degrees}</div>
        <div className={card}>
          {languagesTitle}
          {languageRows}
        </div>
      </div>
    )
  return (
    <div className="flex flex-col gap-10">
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">{degrees}</div>
      <div>
        {languagesTitle}
        <ul className="grid gap-4 sm:grid-cols-3">
          {content.education.languages.map((spoken) => (
            <li key={spoken.id} className={card}>
              <p className="text-lg font-semibold text-slate-900 dark:text-white">{spoken.name}</p>
              <p className="mt-1 text-base text-slate-500">{spoken.level}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const order = ['about', 'experience', 'education', 'skills', 'projects', 'engagements'] as const
const label = (id: (typeof order)[number], language: 'en' | 'fr') =>
  sections.find((section) => section.id === id)![language]

// Only the TOEIC score and the years of judo (Maxime's choice).
const keptFigures = (language: 'en' | 'fr') =>
  figures[language].filter((figure) => figure.value === '925' || figure.value === '15+')

const EPF_MAJOR_URL = 'https://www.epf.fr/formations/majeure-data-and-ai'

// The two figures added in front of the banner: the degree, and the months of experience
// (4 in data & AI at NTICO, 6 as an engineer once Colas is counted).
const bannerText = {
  fr: {
    degree: "Diplôme d'ingénieur",
    degreeDetail: 'Master Data & IA',
    school: 'EPF',
    months: '4 mois',
    monthsLabel: "d'expérience en data & IA",
    monthsDetail: '6 mois en ingénierie, avec Colas',
  },
  en: {
    degree: 'Engineering degree',
    degreeDetail: "Master's in Data & AI",
    school: 'EPF',
    months: '4 months',
    monthsLabel: 'of experience in data & AI',
    monthsDetail: '6 months in engineering, with Colas',
  },
}

function useActiveSection() {
  const [active, setActive] = useState<string>('about')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    for (const id of order) {
      const node = document.getElementById(id)
      if (node) observer.observe(node)
    }
    return () => observer.disconnect()
  }, [])
  return active
}

export function FinalHome({
  content,
  language,
  setLanguage,
  dark,
  toggleDark,
  educationLayout = 2,
  skillsLayout = 3,
}: VariantProps & { educationLayout?: Layout; skillsLayout?: Layout }) {
  const active = useActiveSection()
  const [menuOpen, setMenuOpen] = useState(false)
  const [skill, setSkill] = useState<string | null>(null)
  const { profile } = content

  const nav = (
    <nav className="flex flex-col gap-1">
      {order.map((id) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={() => setMenuOpen(false)}
          className={`group flex items-center gap-3 py-1.5 text-sm font-semibold tracking-wider uppercase transition ${
            active === id
              ? 'text-teal-600 dark:text-teal-300'
              : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
          }`}
        >
          <span
            className={`h-px transition-all duration-300 ${
              active === id ? 'w-10 bg-teal-500' : 'w-5 bg-slate-400 group-hover:w-8'
            }`}
          />
          {label(id, language)}
        </a>
      ))}
    </nav>
  )

  return (
    <div className="min-h-screen bg-white text-slate-700 dark:bg-[#0b1416] dark:text-slate-300">
      {/* A light bar: the title in the middle, language and theme on the right. No section
          links here: the column below already has them. */}
      <TopBar
        language={language}
        setLanguage={setLanguage}
        dark={dark}
        toggleDark={toggleDark}
        left={
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            className="rounded-full border border-slate-300 px-3 py-1 text-sm lg:invisible dark:border-white/20"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        }
      >
        {menuOpen && (
          <div className="border-t border-slate-200 px-6 py-3 lg:hidden dark:border-white/10">
            {nav}
          </div>
        )}
      </TopBar>

      {/* Hero, from variant B. */}
      <section id="top" className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 -right-40 size-[36rem] rounded-full bg-teal-400/20 blur-3xl dark:bg-teal-500/10" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1.4fr_1fr] md:py-24 lg:w-4/5 lg:max-w-none lg:px-0">
          <div className="flex flex-col gap-6">
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-700 dark:bg-teal-400/10 dark:text-teal-300">
              <span className="size-2 animate-pulse rounded-full bg-teal-500" />
              {text[language].lookingShort}
            </span>
            <h1 className="text-6xl leading-[0.9] font-black tracking-tighter text-slate-900 sm:text-7xl lg:text-8xl dark:text-white">
              <AnimatedName name={profile.name} stacked />
            </h1>
            <p className="text-2xl font-semibold text-teal-600 dark:text-teal-300">
              {profile.title}
            </p>
            <p className="max-w-2xl text-lg">{content.about[0]}</p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="rounded-full border-2 border-slate-900 px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-900 hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-slate-900"
              >
                {text[language].seeProjects}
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
            className="mx-auto aspect-[4/5] w-full max-w-md rotate-2 rounded-[2rem] object-cover shadow-2xl transition duration-500 hover:rotate-0"
          />
        </div>

        <div className="border-y border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.03]">
          <dl className="mx-auto flex max-w-6xl flex-wrap items-start justify-center gap-x-16 gap-y-6 px-6 py-8 lg:w-4/5 lg:max-w-none lg:justify-between lg:px-0">
            <a href={EPF_MAJOR_URL} target="_blank" rel="noreferrer" className="group text-center">
              <dt className="text-3xl font-black text-slate-900 sm:text-4xl dark:text-white">
                {bannerText[language].degree}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-sky-600 group-hover:text-sky-800 group-hover:underline dark:text-sky-400 dark:group-hover:text-sky-300">
                {bannerText[language].degreeDetail} · {bannerText[language].school}
              </dd>
            </a>
            <a href="#experience" className="group text-center">
              <dt className="text-4xl font-black text-slate-900 transition group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-300">
                {bannerText[language].months}
              </dt>
              <dd className="mt-1 text-sm text-slate-500">
                {bannerText[language].monthsLabel}
                <span className="block text-xs font-semibold text-sky-600 group-hover:text-sky-800 group-hover:underline dark:text-sky-400 dark:group-hover:text-sky-300">
                  {bannerText[language].monthsDetail}
                </span>
              </dd>
            </a>
            {keptFigures(language).map((figure) => (
              <div key={figure.label} className="text-center">
                <dt className="text-4xl font-black text-slate-900 dark:text-white">
                  {figure.value}
                </dt>
                <dd className="mt-1 text-sm text-slate-500">{figure.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Content, with the column of variant A pushed to the left edge, so the text and the
          projects use most of the width of a computer screen. */}
      <div className="mx-auto max-w-[120rem] lg:grid lg:grid-cols-[12rem_1fr] lg:gap-16 lg:px-10 2xl:gap-24 2xl:px-16">
        <aside className="hidden lg:sticky lg:top-14 lg:flex lg:h-[calc(100vh-3.5rem)] lg:flex-col lg:justify-between lg:py-14">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <img
                src={profile.photo.src}
                alt=""
                className="size-16 rounded-full object-cover ring-2 ring-teal-500/30"
              />
              <p className="text-lg leading-tight font-bold text-slate-900 dark:text-white">
                {profile.name.split(' ').map((word) => (
                  <span key={word} className="block">
                    {word}
                  </span>
                ))}
              </p>
            </div>
            {nav}
          </div>
          <div className="flex flex-col gap-3">
            <CvButton language={language} className="self-start px-4" />
            <SocialLinks className="text-base" />
          </div>
        </aside>

        <main className="flex min-w-0 flex-col gap-24 px-6 py-14 lg:px-0 lg:pr-6">
          <section id="about" className="scroll-mt-20">
            <Reveal>
              <SectionTitle index="01">{label('about', language)}</SectionTitle>
              <div className="flex max-w-6xl flex-col gap-4 text-lg leading-relaxed">
                {content.about.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          </section>

          <section id="experience" className="scroll-mt-20">
            <Reveal>
              <SectionTitle index="02">{label('experience', language)}</SectionTitle>
              <ol className="relative flex flex-col gap-10 border-l-2 border-teal-500/30 pl-8">
                {newestFirst(content.experiences).map((experience) => (
                  <li key={experience.id} className="relative">
                    <span className="absolute top-1.5 -left-[41px] size-4 rounded-full border-4 border-white bg-teal-500 dark:border-[#0b1416]" />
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
                    {experience.summary && (
                      <p className="mt-3 max-w-6xl text-base">{experience.summary}</p>
                    )}
                    {experience.highlights.length > 0 && (
                      <ul className="mt-3 flex max-w-6xl list-disc flex-col gap-1 pl-5 text-base">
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

          <section id="education" className="scroll-mt-20">
            <Reveal>
              <SectionTitle index="03">{label('education', language)}</SectionTitle>
              <Education content={content} layout={educationLayout} />
            </Reveal>
          </section>

          <section id="skills" className="scroll-mt-20">
            <Reveal>
              <SectionTitle index="04">{label('skills', language)}</SectionTitle>
              <SkillExplorer
                content={content}
                language={language}
                active={skill}
                setActive={setSkill}
                layout={skillsLayout}
              />
            </Reveal>
          </section>

          <section id="projects" className="scroll-mt-20">
            <Reveal>
              <SectionTitle index="05">{label('projects', language)}</SectionTitle>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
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

          <section id="engagements" className="scroll-mt-20">
            <Reveal>
              <SectionTitle index="06">{content.ui.engagements.heading}</SectionTitle>
              <div className="grid gap-10 md:grid-cols-2">
                <div className="flex flex-col gap-4">
                  {content.engagements.map((engagement) => (
                    <div
                      key={engagement.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03]"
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
