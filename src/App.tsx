import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { getContent as getRealContent, type Content, type Language } from './content'
import { useDocumentMeta } from './language/useDocumentMeta'
import { useLanguage } from './language/useLanguage'
import { Footer } from './sections/Footer'
import { Home } from './sections/Home'
import { ProjectPage } from './sections/ProjectPage'
import { ScrollOnNavigate } from './sections/ScrollOnNavigate'
import type { PageProps } from './sections/TopBar'

type AppProps = {
  // Tests pass a small fake content here; the real site uses the default.
  getContent?: (language: Language) => Content
}

export default function App({ getContent = getRealContent }: AppProps) {
  const { language, setLanguage } = useLanguage()
  const content = getContent(language)
  useDocumentMeta(language, content.meta)
  // Light or dark: the system's choice at first, then the Visiteur's.
  // `?.`: matchMedia may be missing (tests); then the theme is light.
  const [dark, setDark] = useState(
    () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false,
  )

  const pageProps: PageProps = {
    content,
    language,
    setLanguage,
    dark,
    toggleDark: () => setDark(!dark),
  }

  // BrowserRouter keeps the page in step with the address bar: each <Route> says
  // what to show for one URL. The language stays out of the URL, so a shared
  // link opens in the Visiteur's own Langue d'affichage.
  return (
    <BrowserRouter>
      <ScrollOnNavigate />
      {/* The `dark` class switches every `dark:` style of the page below. */}
      <div className={dark ? 'dark' : ''}>
        <div className="min-h-screen bg-white text-slate-700 dark:bg-[#0b1416] dark:text-slate-300">
          <Routes>
            <Route path="/" element={<Home {...pageProps} />} />
            <Route path="/projects/:id" element={<ProjectPage {...pageProps} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer contact={content.contact} labels={content.ui.contact} language={language} />
        </div>
      </div>
    </BrowserRouter>
  )
}
