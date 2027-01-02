import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { getContent as getRealContent, type Content, type Language } from './content'
import { useDocumentMeta } from './language/useDocumentMeta'
import { useLanguage } from './language/useLanguage'
import { Footer } from './sections/Footer'
import { Guide } from './sections/Guide'
import { Home } from './sections/Home'
import { AnimationProvider, PageTransition } from './sections/Motion'
import { ProjectPage } from './sections/ProjectPage'
import { ScrollOnNavigate } from './sections/ScrollOnNavigate'
import type { PageProps } from './sections/TopBar'
import { useTheme } from './theme/useTheme'

type AppProps = {
  // Tests pass a small fake content here; the real site uses the default.
  getContent?: (language: Language) => Content
}

export default function App({ getContent = getRealContent }: AppProps) {
  const { language, setLanguage } = useLanguage()
  const content = getContent(language)
  useDocumentMeta(language, content.meta)
  const { dark, toggleDark, setTheme } = useTheme()

  const pageProps: PageProps = { content, language, setLanguage, dark, toggleDark }

  // BrowserRouter keeps the page in step with the address bar: each <Route> says
  // what to show for one URL. The language stays out of the URL, so a shared
  // link opens in the Visiteur's own Langue d'affichage.
  return (
    <BrowserRouter>
      <AnimationProvider>
        <ScrollOnNavigate />
        {/* The `dark` class switches every `dark:` style of the page below. */}
        <div className={dark ? 'dark' : ''}>
          <div className="min-h-screen bg-white text-slate-700 dark:bg-night dark:text-slate-300">
            <PageTransition>
              <Routes>
                <Route path="/" element={<Home {...pageProps} />} />
                <Route path="/projects/:id" element={<ProjectPage {...pageProps} />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </PageTransition>
            <Footer contact={content.contact} labels={content.ui.contact} language={language} />
            <Guide
              content={content}
              language={language}
              setLanguage={setLanguage}
              getContent={getContent}
              dark={dark}
              setTheme={setTheme}
            />
          </div>
        </div>
      </AnimationProvider>
    </BrowserRouter>
  )
}
