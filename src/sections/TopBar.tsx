import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { Content, Language } from '../content'
import { LanguageSwitch } from '../language/LanguageSwitch'

// The id of the <main> of each page: where the skip link of the bar leads.
export const MAIN_ID = 'main'

// What every page receives from App: the content, the language and the theme.
export type PageProps = {
  content: Content
  language: Language
  setLanguage: (language: Language) => void
  dark: boolean
  toggleDark: () => void
}

type TopBarProps = PageProps & {
  // On the left: the menu button (home page) or the way back (Fiche projet).
  left?: ReactNode
  // Under the bar: the menu, once opened on a small screen.
  children?: ReactNode
}

// The light bar at the top of every page: « Portfolio » in the middle, the language
// and the theme on the right. It stays at the top while the page scrolls.
export function TopBar({
  content,
  language,
  setLanguage,
  dark,
  toggleDark,
  left,
  children,
}: TopBarProps) {
  const labels = content.ui.topBar
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-night/80">
      {/* The first stop of the Tab key: hidden until it gets the focus, it jumps over
          the bar to the <main> of the page (id MAIN_ID). */}
      <a
        href={`#${MAIN_ID}`}
        // Moves the focus without writing #main in the address and the history.
        onClick={(event) => {
          event.preventDefault()
          const main = document.getElementById(MAIN_ID)
          main?.focus()
          main?.scrollIntoView()
        }}
        className="sr-only rounded-full bg-white px-4 py-2 text-sm font-semibold text-link-600 shadow-lg focus:not-sr-only focus:absolute focus:top-2 focus:left-4 focus:z-30 dark:bg-night dark:text-link-400"
      >
        {labels.skipToContent}
      </a>
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-6 py-3 lg:w-4/5 lg:max-w-none lg:px-0">
        <div className="justify-self-start">{left}</div>
        <Link
          to="/"
          onClick={() => window.scrollTo(0, 0)}
          className="text-sm font-semibold tracking-[0.3em] text-slate-900 uppercase dark:text-white"
        >
          {labels.title}
        </Link>
        <div className="flex items-center gap-2 justify-self-end">
          <LanguageSwitch
            labels={content.ui.languageSwitch}
            language={language}
            onChange={setLanguage}
          />
          {/* aria-pressed: screen readers announce whether the dark theme is on. */}
          <button
            type="button"
            onClick={toggleDark}
            aria-pressed={dark}
            aria-label={labels.darkTheme}
            title={labels.darkTheme}
            className="grid size-8 place-items-center rounded-full border border-brand-600/40 text-brand-700 transition motion-safe:hover:rotate-12 hover:bg-brand-50 dark:border-brand-400/40 dark:text-brand-300 dark:hover:bg-white/5"
          >
            <span aria-hidden="true">{dark ? '☾' : '☀'}</span>
          </button>
        </div>
      </div>
      {children}
    </header>
  )
}
