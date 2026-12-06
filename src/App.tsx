import { BrowserRouter, Navigate, Route, Routes, useLocation, useSearchParams } from 'react-router'
import { getContent as getRealContent, type Content, type Language } from './content'
import { LanguageSwitch } from './language/LanguageSwitch'
import { useDocumentMeta } from './language/useDocumentMeta'
import { useLanguage } from './language/useLanguage'
import { About } from './sections/About'
import { Education } from './sections/Education'
import { Engagements } from './sections/Engagements'
import { CvPreviewButton } from './sections/CvPreview'
import { Experiences } from './sections/Experiences'
import { Footer } from './sections/Footer'
import { StylePrototype } from './prototype/StylePrototype'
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
      {/* In development, the validated style (the final look) replaces the home page and the Fiche projet. ?variant=actuel shows the OLD look of src/sections/. */}
      <PrototypeVariant content={content} language={language} setLanguage={setLanguage} />
      <PrototypeHidden>
        <header className="fixed top-0 right-0 z-10 flex items-center gap-3 p-4">
          {/* The CV of the Langue d'affichage; the footer offers both. */}
          <CvPreviewButton
            cvs={content.contact.cvs}
            cvLanguage={language}
            siteLanguage={language}
            labels={content.ui.contact}
            className="rounded-full bg-teal-700 px-3 py-1 text-sm font-semibold text-white hover:bg-teal-800"
          >
            {content.ui.contact.headerCv}
          </CvPreviewButton>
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
        <Footer contact={content.contact} labels={content.ui.contact} language={language} />
      </PrototypeHidden>
    </BrowserRouter>
  )
}

// The validated style (src/prototype/) is the site Maxime sees in development (ADR 0003).
// It goes away once rewritten into src/sections/ (issue #13).
function useShowPrototype() {
  const [params] = useSearchParams()
  const { pathname } = useLocation()
  // Not in the tests (MODE 'test'): they check the real site.
  if (!import.meta.env.DEV || import.meta.env.MODE === 'test') return false
  const prototyped = pathname === '/' || pathname.startsWith('/projects/')
  return prototyped && params.get('variant') !== 'actuel'
}

function PrototypeHidden({ children }: { children: React.ReactNode }) {
  return useShowPrototype() ? null : <>{children}</>
}

function PrototypeVariant(props: {
  content: Content
  language: Language
  setLanguage: (language: Language) => void
}) {
  if (!useShowPrototype()) return null
  return <StylePrototype {...props} />
}
