import { useEffect, useState } from 'react'
import type { Content, Highlight } from '../content'
import { About } from './About'
import { CvButton, SocialLinks } from './ContactButtons'
import { Education } from './Education'
import { Engagements } from './Engagements'
import { Experiences } from './Experiences'
import { Projects } from './Projects'
import { Skills } from './Skills'
import { MAIN_ID, TopBar, type PageProps } from './TopBar'

// The sections, in the order Maxime chose.
const sectionIds = [
  'about',
  'experience',
  'education',
  'skills',
  'projects',
  'engagements',
] as const
// `(typeof sectionIds)[number]`: any one of the ids of the list above ('about' | 'experience' | …).
type SectionId = (typeof sectionIds)[number]

const sectionLabel = (id: SectionId, ui: Content['ui']) =>
  ({
    about: ui.about.heading,
    experience: ui.experiences.heading,
    education: ui.education.heading,
    skills: ui.skills.heading,
    projects: ui.projects.heading,
    engagements: ui.engagements.navLabel,
  })[id]

// The home page: a large header (name, photo, CV), a grey band of key facts, then the
// sections, with a column fixed on the left on a computer screen (photo, list of
// sections).
export function Home(props: PageProps) {
  const { content, language } = props
  const { profile, ui } = content
  const active = useActiveSection()
  const [menuOpen, setMenuOpen] = useState(false)
  // The Compétence chosen in the Skills section, shared with the project cards.
  const [skill, setSkill] = useState<string | null>(null)

  const nav = (
    <nav aria-label={ui.topBar.sections} className="flex flex-col gap-1">
      {sectionIds.map((id) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={() => setMenuOpen(false)}
          // aria-current: screen readers say which section is on screen.
          aria-current={active === id ? 'location' : undefined}
          className={`group flex items-center gap-3 py-1.5 text-sm font-semibold tracking-wider uppercase transition ${
            active === id
              ? 'text-brand-600 dark:text-brand-300'
              : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-px transition-all duration-300 motion-reduce:transition-none ${
              active === id ? 'w-10 bg-brand-500' : 'w-5 bg-slate-400 group-hover:w-8'
            }`}
          />
          {sectionLabel(id, ui)}
        </a>
      ))}
    </nav>
  )

  return (
    <>
      <TopBar
        {...props}
        left={
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={ui.topBar.menu}
            className="rounded-full border border-slate-300 px-3 py-1 text-sm lg:invisible dark:border-white/20"
          >
            <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
          </button>
        }
      >
        {menuOpen && (
          <div className="border-t border-slate-200 px-6 py-3 lg:hidden dark:border-white/10">
            {nav}
          </div>
        )}
      </TopBar>

      <section id="top" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 -right-40 size-[36rem] rounded-full bg-brand-400/20 blur-3xl dark:bg-brand-500/10"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-[1.4fr_1fr] md:py-24 lg:w-4/5 lg:max-w-none lg:px-0">
          <div className="flex flex-col gap-6">
            <p className="inline-flex items-center gap-2 self-start rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700 dark:bg-brand-400/10 dark:text-brand-300">
              <span aria-hidden="true" className="size-2 animate-pulse rounded-full bg-brand-500" />
              {profile.lookingFor}
            </p>
            <h1 className="text-6xl leading-[0.9] font-black tracking-tighter text-slate-900 sm:text-7xl lg:text-8xl dark:text-white">
              <AnimatedName name={profile.name} />
            </h1>
            <p className="text-2xl font-semibold text-brand-600 dark:text-brand-300">
              {profile.title}
            </p>
            <p className="max-w-2xl text-lg">{content.about[0]}</p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="rounded-full border-2 border-slate-900 px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-900 hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-slate-900"
              >
                {ui.home.seeProjects}
              </a>
              <CvButton content={content} language={language} />
              <SocialLinks content={content} />
            </div>
          </div>
          {/* width/height: the browser keeps the room for the photo before it loads. */}
          <img
            src={profile.photo.src}
            alt={profile.photo.alt}
            width={512}
            height={512}
            // The first image of the page: the browser fetches it before the others.
            fetchPriority="high"
            className="mx-auto aspect-[4/5] w-full max-w-md rotate-2 rounded-[2rem] object-cover shadow-2xl transition duration-500 hover:rotate-0 motion-reduce:rotate-0"
          />
        </div>
        <Highlights highlights={content.highlights} />
      </section>

      {/* The column is pushed to the left edge, so that the text and the projects use
          most of the width of a computer screen. */}
      <div className="mx-auto max-w-[120rem] lg:grid lg:grid-cols-[12rem_1fr] lg:gap-16 lg:px-10 2xl:gap-24 2xl:px-16">
        <aside className="hidden lg:sticky lg:top-14 lg:flex lg:h-[calc(100vh-3.5rem)] lg:flex-col lg:py-14">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <img
                src={profile.photo.src}
                alt=""
                className="size-16 rounded-full object-cover ring-2 ring-brand-500/30"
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
          {/* No CV or contact links here: the header and the footer already have them. */}
        </aside>

        {/* tabIndex={-1}: the skip link can give it the focus, the Tab key never stops on it. */}
        <main
          id={MAIN_ID}
          tabIndex={-1}
          className="flex min-w-0 scroll-mt-14 outline-none flex-col gap-24 px-6 py-14 lg:px-0 lg:pr-6"
        >
          <About paragraphs={content.about} heading={ui.about.heading} />
          <Experiences
            experiences={content.experiences}
            labels={ui.experiences}
            language={language}
          />
          <Education education={content.education} labels={ui.education} />
          <Skills content={content} active={skill} setActive={setSkill} />
          <Projects content={content} activeSkill={skill} />
          <Engagements
            engagements={content.engagements}
            interests={content.interests}
            labels={ui.engagements}
          />
        </main>
      </div>
    </>
  )
}

// The grey band of key facts. A fact with an address is a link: its second line is
// coloured like one.
function Highlights({ highlights }: { highlights: Highlight[] }) {
  return (
    <div className="border-y border-slate-200 bg-slate-50 dark:border-white/10 dark:bg-white/[0.03]">
      <ul className="mx-auto flex max-w-6xl flex-wrap items-start justify-center gap-x-16 gap-y-6 px-6 py-8 lg:w-4/5 lg:max-w-none lg:justify-between lg:px-0">
        {highlights.map((highlight) => {
          const body = (
            <>
              <span className="block text-3xl font-black text-slate-900 transition group-hover:text-brand-600 sm:text-4xl dark:text-white dark:group-hover:text-brand-300">
                {highlight.value}
              </span>
              {highlight.label && (
                <span className="mt-1 block text-sm text-slate-500 dark:text-slate-400">
                  {highlight.label}
                </span>
              )}
              {highlight.detail && (
                <span
                  className={`mt-1 block text-sm font-semibold ${
                    highlight.href
                      ? 'text-link-600 group-hover:text-link-800 group-hover:underline dark:text-link-400 dark:group-hover:text-link-300'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {highlight.detail}
                </span>
              )}
            </>
          )
          // A web address opens in a new tab; a "#section" stays on the page.
          const external = highlight.href?.startsWith('http')
          return (
            <li key={highlight.id} className="text-center">
              {highlight.href ? (
                <a
                  href={highlight.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  className="group"
                >
                  {body}
                </a>
              ) : (
                body
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

// The name on two lines ("Maxime" / "Morotti", never cut in the middle), letter by
// letter, each one rising a little after the previous. Screen readers get the name
// once, whole (the `sr-only` text), not letter by letter.
function AnimatedName({ name }: { name: string }) {
  const words = name.split(' ')
  // Where each word starts in the full name, so the delays follow on from one word to the next.
  const starts = words.map((_, index) =>
    words.slice(0, index).reduce((total, word) => total + word.length + 1, 0),
  )
  return (
    <span className="block">
      <span className="sr-only">{name}</span>
      {words.map((word, wordIndex) => (
        <span key={word} className="block" aria-hidden="true">
          {[...word].map((letter, index) => (
            <span
              key={index}
              className="name-letter"
              style={{ animationDelay: `${(starts[wordIndex] + index) * 40}ms` }}
            >
              {letter}
            </span>
          ))}
        </span>
      ))}
    </span>
  )
}

// The section on screen, to light it up in the list of sections. IntersectionObserver
// tells when a section crosses the middle of the screen; without it, nothing is lit.
function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id as SectionId)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    for (const id of sectionIds) {
      const node = document.getElementById(id)
      if (node) observer.observe(node)
    }
    return () => observer.disconnect()
  }, [])
  return active
}
