import { BrowserRouter, Navigate, Route, Routes, useLocation, useSearchParams } from 'react-router'
import { getContent as getRealContent, type Content, type Language } from './content'
import { LanguageSwitch } from './language/LanguageSwitch'
import { useDocumentMeta } from './language/useDocumentMeta'
import { useLanguage } from './language/useLanguage'
import { About } from './sections/About'
import { Education } from './sections/Education'
import { Engagements } from './sections/Engagements'
import { Experiences } from './sections/Experiences'
import { PrototypeSwitcher } from './prototype/PrototypeSwitcher'
import { DEFAULT_VARIANT, prototypeVariants, StylePrototype } from './prototype/StylePrototype'
import { Home } from './sections/Home'
import { ProjectPage } from './sections/ProjectPage'
import { Projects } from './sections/Projects'
import { ScrollOnNavigate } from './sections/ScrollOnNavigate'
import { Skills } from './sections/Skills'

type AppProps = {
  // Tests pass a small fake content here; the real site uses the default.
  getContent?: (language: Language) => Content
}

export default function App({ getContent = getRealContent }: AppProps) {
  const { language, setLanguage } = useLanguage()
  const content = getContent(language)
  useDocumentMeta(language, content.meta)

  // BrowserRouter keeps the page in step with the address bar: each <Route> says
  // what to show for one URL. The language stays out of the URL, so a shared
  // link opens in the Visiteur's own Langue d'affichage.
  return (
    <BrowserRouter>
      <ScrollOnNavigate />
      {/* PROTOTYPE: in development, E1 replaces the home page and the Fiche projet (?variant=actuel for the real site). */}
      <PrototypeVariant content={content} language={language} setLanguage={setLanguage} />
      <PrototypeHidden>
        <header className="fixed top-0 right-0 z-10 p-4">
          <LanguageSwitch
            labels={content.ui.languageSwitch}
            language={language}
            onChange={setLanguage}
          />
        </header>
      </PrototypeHidden>
      <PrototypeHidden>
        <main className="min-h-screen bg-white">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Home profile={content.profile} />
                  <About paragraphs={content.about} labels={content.ui.about} />
                  <Experiences
                    experiences={content.experiences}
                    labels={content.ui.experiences}
                    language={language}
                  />
                  <Projects projects={content.projects} labels={content.ui.projects} />
                  <Skills content={content} />
                  <Education education={content.education} labels={content.ui.education} />
                  <Engagements
                    engagements={content.engagements}
                    interests={content.interests}
                    labels={content.ui.engagements}
                  />
                </>
              }
            />
            <Route path="/projects/:id" element={<ProjectPage content={content} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </PrototypeHidden>
    </BrowserRouter>
  )
}

// PROTOTYPE (branche prototype/style-portfolio) — à retirer avant toute fusion dans main.
function usePrototypeVariant() {
  const [params] = useSearchParams()
  const { pathname } = useLocation()
  // Not in the tests (MODE 'test'): they check the real site.
  if (!import.meta.env.DEV || import.meta.env.MODE === 'test') return null
  const variant = params.get('variant') ?? DEFAULT_VARIANT
  const prototyped = pathname === '/' || pathname.startsWith('/projects/')
  return prototyped && variant !== 'actuel' ? variant : null
}

function PrototypeHidden({ children }: { children: React.ReactNode }) {
  return usePrototypeVariant() ? null : <>{children}</>
}

function PrototypeVariant(props: {
  content: Content
  language: Language
  setLanguage: (language: Language) => void
}) {
  const variant = usePrototypeVariant()
  if (!import.meta.env.DEV || import.meta.env.MODE === 'test') return null
  return (
    <>
      {variant && <StylePrototype variant={variant} {...props} />}
      <PrototypeSwitcher variants={prototypeVariants} />
    </>
  )
}
